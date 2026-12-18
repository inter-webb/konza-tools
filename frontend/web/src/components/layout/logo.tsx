import type { SVGProps } from 'react';

export const gearPath =
  'M42.43 16.73L46.87 17.33L46.87 21.67L42.43 22.27A14.2 14.2 0 0 1 40.31 27.39L43.03 30.95L39.95 34.03L36.39 31.31A14.2 14.2 0 0 1 31.27 33.43L30.67 37.87L26.33 37.87L25.73 33.43A14.2 14.2 0 0 1 20.61 31.31L17.05 34.03L13.97 30.95L16.69 27.39A14.2 14.2 0 0 1 14.57 22.27L10.13 21.67L10.13 17.33L14.57 16.73A14.2 14.2 0 0 1 16.69 11.61L13.97 8.05L17.05 4.97L20.61 7.69A14.2 14.2 0 0 1 25.73 5.57L26.33 1.13L30.67 1.13L31.27 5.57A14.2 14.2 0 0 1 36.39 7.69L39.95 4.97L43.03 8.05L40.31 11.61A14.2 14.2 0 0 1 42.43 16.73Z';
const wrenchPath =
  'M20.50 6.99V15.57L24.00 17.50L27.50 15.57V6.99A9.2 9.2 0 0 1 27.60 23.97V42.50A3.6 3.6 0 0 1 20.40 42.50V23.97A9.2 9.2 0 0 1 20.50 6.99Z';

/**
 * The Konza mark: a wrench on a gear. On a colored ground, set `--mark-gap` to
 * that ground and `--mark-wrench` to a color that shows on it.
 */
export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden viewBox="0 0 48 48" {...props}>
      <path className="gear fill-cyan" d={gearPath} />
      <path
        d={wrenchPath}
        fill="var(--mark-wrench, var(--accent))"
        paintOrder="stroke"
        stroke="var(--mark-gap, #fff)"
        strokeLinejoin="round"
        strokeWidth="2.6"
        transform="rotate(45 24 24)"
      />
    </svg>
  );
}

/** A turning gear, for the time a tool is working. */
export function WorkingGear() {
  return (
    <svg aria-hidden className="animate-turn" viewBox="9 0 39 39">
      <path
        d={`${gearPath}M22.5 19.5a6 6 0 1 0 12 0a6 6 0 1 0-12 0Z`}
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  );
}
