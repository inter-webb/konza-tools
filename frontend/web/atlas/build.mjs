/*
 * Builds the Konza Atlas: the design system as a web page.
 *
 *   pnpm atlas           check the colors, then write docs/brand/atlas/
 *   pnpm atlas --check   check the colors only
 *
 * Words come from docs/brand/design-system/README.md, color values from
 * globals.css and specimens from the real components, so nothing is copied by
 * hand. It stops when a pair in tokens.json has too little contrast, when a
 * color has no row there, or when a row or a specimen matches nothing.
 */
import { realpathSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { createViteServer } from 'vitest/node';

// The real path, because on Windows "d:" and "D:" would load React twice
const web = realpathSync.native(path.join(import.meta.dirname, '..'));
const book = path.resolve(web, '../../docs/brand/design-system');
const out = path.resolve(web, '../../docs/brand/atlas');
const read = (...parts) => readFile(path.join(...parts), 'utf8');

/* ---------------------------------------------------------------- colors */

/** Every `--name: value;`, with the `--color-` prefix taken off. */
const variables = (css) =>
  Object.fromEntries(
    [...css.matchAll(/--(?:color-)?([\w-]+):\s*([^;{}]+);/g)].map(
      ([, name, value]) => [name, value.trim()],
    ),
  );

/** Linear red, green and blue, from #rgb, #rrggbb or oklch(). */
function linear(color) {
  if (color.startsWith('#')) {
    const hex = color.length === 4 ? color.replace(/[^#]/g, '$&$&') : color;

    return [1, 3, 5].map((at) => {
      const value = parseInt(hex.slice(at, at + 2), 16) / 255;

      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
  }
  const parts = color.match(/^oklch\(([\d.]+)(%?) ([\d.]+) ([\d.]+)\)$/);

  if (!parts) throw new Error(`Cannot read the color "${color}"`);
  const lightness = Number(parts[1]) / (parts[2] ? 100 : 1);
  const hue = (Number(parts[4]) * Math.PI) / 180;
  const a = Number(parts[3]) * Math.cos(hue);
  const b = Number(parts[3]) * Math.sin(hue);
  const l = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;

  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((value) => Math.min(1, Math.max(0, value)));
}

function contrast(one, other) {
  const [low, high] = [one, other]
    .map((color) => {
      const [r, g, b] = linear(color);

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    })
    .sort((x, y) => x - y);

  return (high + 0.05) / (low + 0.05);
}

const toHex = (color) =>
  `#${linear(color)
    .map((value) =>
      value <= 0.0031308 ? 12.92 * value : 1.055 * value ** (1 / 2.4) - 0.055,
    )
    .map((value) =>
      Math.round(255 * value)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;

const needed = { text: 4.5, graphic: 3 };

async function checkColors() {
  const tokens = JSON.parse(await read(book, 'tokens.json'));
  const ours = variables(await read(web, 'src/app/globals.css'));
  const tailwind = await read(web, 'node_modules/tailwindcss/theme.css');
  const values = { ...variables(tailwind), ...ours };
  const problems = [];

  for (const [name, value] of Object.entries(ours)) {
    if (/^(#|oklch)/.test(value) && !tokens.some((row) => row.name === name)) {
      problems.push(`${name} is in globals.css but not in tokens.json`);
    }
  }
  for (const name of tokens.flatMap((token) => [
    token.name,
    ...(token.on ?? []),
  ])) {
    if (!values[name]) problems.push(`tokens.json names an unknown ${name}`);
  }
  if (problems.length > 0) throw new Error(problems.join('\n'));

  const colors = tokens.map((token) => {
    const pairs = (token.on ?? [])
      .map((ground) => ({
        ground,
        ratio: contrast(values[token.name], values[ground]),
      }))
      .sort((x, y) => x.ratio - y.ratio);

    for (const { ground, ratio } of pairs) {
      if (ratio < needed[token.role]) {
        problems.push(
          `${token.name} on ${ground} is ${ratio.toFixed(2)}:1, needs ${needed[token.role]}:1`,
        );
      }
    }

    return { ...token, hex: toHex(values[token.name]), worst: pairs[0] };
  });

  if (problems.length > 0) throw new Error(problems.join('\n'));
  console.log(`Colors: all ${tokens.length} pass`);

  return colors;
}

/* ----------------------------------------------------------------- words */

const inline = (text) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');

/** Only what the book uses: paragraphs, lists and tables. */
const toHtml = (markdown) =>
  markdown
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map((block) => {
      if (block.startsWith('- ')) {
        const items = block.slice(2).split(/\n- /);

        return `<ul>${items.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`;
      }
      if (!block.startsWith('|')) return `<p>${inline(block)}</p>`;

      const [head, , ...rows] = block.split('\n').map((line) =>
        line
          .split('|')
          .slice(1, -1)
          .map((cell) => inline(cell.trim())),
      );
      const row = (cells, tag) =>
        `<tr>${cells.map((cell) => `<${tag}>${cell}</${tag}>`).join('')}</tr>`;

      return `<table><thead>${row(head, 'th')}</thead><tbody>${rows.map((cells) => row(cells, 'td')).join('')}</tbody></table>`;
    })
    .join('');

const slug = (title) => title.toLowerCase().replace(/[^a-z]+/g, '-');

/** The book as HTML, with each specimen under the heading of the same name. */
function writeBook(markdown, specimens) {
  const unused = new Set(Object.keys(specimens));
  const withSpecimen = (text) => {
    const title = text.slice(0, text.indexOf('\n'));

    unused.delete(title);

    return {
      title,
      words: toHtml(text.slice(title.length)),
      specimen: specimens[title] ?? '',
    };
  };
  const sections = markdown
    .split(/^## /m)
    .slice(1)
    .map((section) => {
      const [intro, ...parts] = section.split(/^### /m).map(withSpecimen);

      return { ...intro, parts };
    });

  if (unused.size > 0) {
    throw new Error(`No heading in the book for: ${[...unused].join(', ')}`);
  }

  return {
    links: sections
      .map(({ title }) => `<a href="#${slug(title)}">${title}</a>`)
      .join(''),
    body: sections
      .map(
        ({ title, words, specimen, parts }) =>
          `<section id="${slug(title)}"><h2>${title}</h2><div class="words">${words}</div>${specimen}${parts
            .map(
              (part) =>
                `<div class="part"><div class="words"><h3>${part.title}</h3>${part.words}</div>${part.specimen}</div>`,
            )
            .join('')}</section>`,
      )
      .join('\n'),
  };
}

/* ------------------------------------------------------------------ page */

const colors = await checkColors();

if (!process.argv.includes('--check')) {
  // The Vite that Vitest brings can already read the app's TSX and CSS
  const server = await createViteServer({
    root: web,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    server: { middlewareMode: true, ws: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    resolve: { alias: { '@': path.join(web, 'src') } },
  });

  try {
    const compiled = await server.ssrLoadModule('/src/app/globals.css?inline');
    const font = await readFile(path.join(web, 'src/app/fonts/gabarito.woff2'));
    const css = compiled.default
      .replace(
        /url\([^)]*gabarito\.woff2[^)]*\)/,
        `url(data:font/woff2;base64,${font.toString('base64')})`,
      )
      // Konza is light only, whatever theme the page is viewed in
      .replace(/\[data-theme="?dark"?\]/g, '[data-theme="unused"]');
    const { render } = await server.ssrLoadModule('/atlas/page.tsx');
    const { hero, screens, specimens } = render(colors);
    const { links, body } = writeBook(await read(book, 'README.md'), specimens);
    const page = (await read(import.meta.dirname, 'page.html'))
      .replace('<!-- hero -->', () => hero)
      .replace('<!-- links -->', () => links)
      .replace('<!-- body -->', () => body);

    await rm(out, { recursive: true, force: true });
    await mkdir(out);
    await writeFile(path.join(out, 'app.css'), css);
    await writeFile(path.join(out, 'index.html'), page);
    for (const [name, html] of Object.entries(screens)) {
      await writeFile(
        path.join(out, `${name}.html`),
        `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Konza ${name} screen</title><link rel="stylesheet" href="app.css"></head><body class="bg-background antialiased"><div inert>${html}</div></body></html>\n`,
      );
    }
    console.log('Wrote docs/brand/atlas');
  } finally {
    await server.close();
  }
}
