import { FormProblem } from '@/lib/pdf-text';

/*
 * Every figure here is listed with its source in docs/materials-estimator.md,
 * for a quantity surveyor to check. Change both together.
 */

export type Job = 'wall' | 'concrete' | 'plaster';
export type Strength = '15' | '25' | '30';
export type BlockWidth = '100' | '150' | '200';

/** What the user typed. Lengths are in metres, thickness in mm. */
export type EstimateForm = {
  job: Job;
  length: string;
  height: string;
  width: string;
  thickness: string;
  /** Doors and windows, in square metres. May be empty. */
  openings: string;
  block: BlockWidth;
  strength: Strength;
  sides: '1' | '2';
};

export type Material = { name: string; amount: string; note?: string };
export type Estimate = {
  /** What was measured, such as "Block wall, 24 m²". */
  title: string;
  /** What the figures assume. */
  basis: string;
  materials: Material[];
};

const BAG = 0.033; // m³ in a 50 kg bag of cement
const BARROW = 0.065; // m³ in a builder's wheelbarrow, filled level
const WASTE = 1.1; // blocks, sand, stone and mortar
const CEMENT_WASTE = 1.03; // cement in concrete
const DRY = 1.5; // loose cement and sand shrink when they are mixed wet

/** Bags of cement, and m³ of sand and of stone, for 1 m³ of concrete. */
const concrete: Record<
  Strength,
  { bags: number; sand: number; stone: number }
> = {
  '15': { bags: 5.5, sand: 0.75, stone: 0.75 },
  '25': { bags: 7, sand: 0.7, stone: 0.7 },
  '30': { bags: 10, sand: 0.65, stone: 0.65 },
};

const BLOCK = { length: 0.4, height: 0.2, joint: 0.01 }; // joint included in both
const MORTAR_SAND = 6; // parts of sand to 1 of cement
const PLASTER_SAND = 5;
const PLASTER_THICKNESS = 0.015;

/** Rounds up, but not because of a tiny calculation error. */
const up = (value: number, step = 1) => Math.ceil(value / step - 1e-6) * step;

function read(text: string, name: string, max: number): number {
  const value = /^\d+(\.\d+)?$/.test(text.trim()) ? Number(text) : 0;

  if (value <= 0 || value > max) {
    throw new FormProblem(
      `${name}: write a number above 0 and up to ${max}, such as 3 or 2.4.`,
    );
  }

  return value;
}

const show = (value: number) => String(Number(value.toFixed(2)));

const count = (value: number, one: string) =>
  `${up(value)} ${one}${up(value) === 1 ? '' : 's'}`;

const cement = (bags: number): Material => ({
  name: 'Cement',
  amount: `${count(bags, 'bag')} of 50 kg`,
});

const loose = (name: string, volume: number): Material => ({
  name,
  amount: `${show(up(volume, 0.1))} m³`,
  note: `about ${count(volume / BARROW, 'level wheelbarrow')}`,
});

/** Cement and sand for a volume of wet mortar or plaster, waste included. */
function mix(volume: number, sandParts: number): Material[] {
  const part = (volume * WASTE * DRY) / (1 + sandParts);

  return [cement(part / BAG), loose('Sand', part * sandParts)];
}

/** The wall without its doors and windows. */
function wallArea(form: EstimateForm): number {
  const full =
    read(form.length, 'Length', 1000) * read(form.height, 'Height', 100);
  const openings = form.openings.trim()
    ? read(form.openings, 'Doors and windows', 10_000)
    : 0;

  if (openings >= full) {
    throw new FormProblem('Doors and windows are larger than the wall.');
  }

  return full - openings;
}

/** Works out what to buy, or throws a FormProblem that says what to fix. */
export function estimate(form: EstimateForm): Estimate {
  if (form.job === 'concrete') {
    const volume =
      (read(form.length, 'Length', 1000) *
        read(form.width, 'Width', 1000) *
        read(form.thickness, 'Thickness', 2000)) /
      1000;
    const { bags, sand, stone } = concrete[form.strength];

    return {
      title: `Concrete, ${show(volume)} m³`,
      basis: `${form.strength} MPa concrete with damp sand and 19 mm stone. Includes 10% extra sand and stone, and 3% extra cement.`,
      materials: [
        cement(volume * bags * CEMENT_WASTE),
        loose('Sand', volume * sand * WASTE),
        loose('Stone', volume * stone * WASTE),
      ],
    };
  }

  const area = wallArea(form);

  if (form.job === 'plaster') {
    const plastered = area * Number(form.sides);

    return {
      title: `Plaster, ${show(plastered)} m²`,
      basis: `Plaster 15 mm thick, 1 part cement to ${PLASTER_SAND} parts sand. Includes 10% extra.`,
      materials: mix(plastered * PLASTER_THICKNESS, PLASTER_SAND),
    };
  }

  const blocks = area / (BLOCK.length * BLOCK.height);
  const { length, height, joint } = BLOCK;
  const mortar =
    blocks * (length + height - joint) * joint * (Number(form.block) / 1000);

  return {
    title: `Block wall, ${show(area)} m²`,
    basis: `Solid blocks of 400 × 200 × ${form.block} mm with 10 mm joints. Mortar is 1 part cement to ${MORTAR_SAND} parts sand. Includes 10% extra. The foundation is not included.`,
    materials: [
      { name: 'Blocks', amount: String(up(blocks * WASTE)) },
      ...mix(mortar, MORTAR_SAND),
    ],
  };
}
