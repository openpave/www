import * as z from 'zod';

/*
 * The data behind the calculators: what a valid pavement structure, load, evaluation
 * point and deflection bowl look like, and the rules for the values that are filled
 * in for the user.
 *
 * Each schema describes valid data. While something is being edited its numbers can
 * also be `null` (an empty input), which is what the `...Row` types allow.
 */

/** The same shape, but with every number allowed to be missing. */
export type Editable<T> = { [K in keyof T]: T[K] extends number ? number | null : T[K] };

const number = (label: string) => z.number({ error: `${label} cannot be empty` });
/** `null` (an empty input) and anything else that is not a number become NaN. */
const nan = (v: unknown) => (typeof v === 'number' ? v : NaN);

// ---- Layers

const Layer = z.object({
	// thickness in mm; zero for a semi-infinite bottom layer
	t: number('Thickness').min(0, 'Thickness cannot be negative'),
	// elastic modulus in MPa
	e: number('Modulus').gt(0, 'Modulus must be greater than zero'),
	v: number("Poisson's ratio")
		.gt(0, "Poisson's ratio must be greater than zero")
		.max(0.5, "Poisson's ratio cannot be more than 0.5"),
	// interface friction with the layer below, from 0 (none) to 1 (full)
	s: number('Friction')
		.gt(0, 'Friction must be greater than zero')
		.max(1, 'Friction cannot be more than 1'),
});
export const Layers = z
	.array(Layer)
	.min(1)
	.check((ctx) => {
		for (let i = 0; i < ctx.value.length - 1; i++) {
			if (ctx.value[i].t === 0) {
				ctx.issues.push({
					code: 'custom',
					message: 'Only the last layer can have zero thickness',
					path: [i, 't'],
					input: ctx.value,
				});
			}
		}
	});
export type Layer = z.infer<typeof Layer>;
export type Layers = z.infer<typeof Layers>;
export type LayerRow = Editable<Layer>;
export const newLayer = (): LayerRow => ({ t: null, e: null, v: null, s: 1 });

/**
 * The depth to the bottom of each layer, for display: blank until the thicknesses
 * above are known, and infinite for a bottom layer of zero thickness.
 */
export function layerDepths(rows: LayerRow[]): string[] {
	const depths: string[] = [];
	let d = 0;
	for (let i = 0; i < rows.length; i++) {
		const t = nan(rows[i].t);
		if (t === 0 && i === rows.length - 1 && (i === 0 || depths[i - 1] !== '')) {
			depths.push(String.fromCharCode(8734)); // &infin;
			continue;
		}
		d = isNaN(t) || t === 0 ? NaN : d + t;
		depths.push(isNaN(d) ? '' : d.toFixed(1).replace(/[.][0]+$/, ''));
	}
	return depths;
}

// ---- Loads

const Load = z.object({
	// position in mm
	x: number('X'),
	y: number('Y'),
	// load in kN, contact pressure in kPa and radius in mm
	l: number('Load').gt(0, 'Load must be greater than zero'),
	p: number('Pressure').gt(0, 'Pressure must be greater than zero'),
	a: number('Radius').gt(0, 'Radius must be greater than zero'),
	// which of load, pressure and radius is computed from the other two
	c: z.enum(['', 'l', 'p', 'a']).catch(''),
});
export const Loads = z.array(Load).min(1);
export type Load = z.infer<typeof Load>;
export type Loads = z.infer<typeof Loads>;
export type LoadRow = Editable<Load>;
export const newLoad = (): LoadRow => ({ x: null, y: null, l: null, p: null, a: null, c: '' });

const loadParts = ['l', 'p', 'a'] as const;
type LoadPart = (typeof loadParts)[number];

/**
 * A value worked out for the user, with as many figures as are worth showing in an
 * input: five significant ones.
 */
export const rounded = (value: number) => Number(value.toPrecision(5));

// (The calculation is given the two parts that were entered, not the computed one,
// so rounding it for display loses nothing: see `addLoads`.)
function computeLoadPart(row: LoadRow, part: LoadPart) {
	const l = nan(row.l);
	const p = nan(row.p);
	const a = nan(row.a);
	switch (part) {
		case 'l':
			row.l = rounded(p * Math.PI * (a / 1000) ** 2);
			break;
		case 'p':
			row.p = rounded(l / (Math.PI * (a / 1000) ** 2));
			break;
		case 'a':
			row.a = rounded(Math.sqrt(l / p / Math.PI) * 1000);
			break;
	}
	row.c = part;
}

/**
 * A circular load is defined by any two of load, pressure and radius. Fill in the
 * third, and remember in `c` which one that was.
 *
 * `edited` is the part that the user has just changed, if any. Once two parts are
 * given the missing one is computed, and from then on it follows the other two. To
 * have a different part computed, clear it and then change one of the others.
 */
export function resolveLoad(row: LoadRow, edited?: string) {
	const missing = loadParts.filter((part) => isNaN(nan(row[part])));
	if (missing.length === 0) {
		// Everything is there. Something still has to give when a part changes:
		// the part that was computed before or, failing that, the load.
		computeLoadPart(row, row.c || 'l');
	} else if (missing.length === 1 && missing[0] !== edited) {
		// (Not when the user has just emptied that part: they are about to type.)
		computeLoadPart(row, missing[0]);
	}
}

// ---- Evaluation points

const Point = z.object({
	// position in mm, with z measured down from the surface
	x: number('X'),
	y: number('Y'),
	z: number('Z'),
	// the layer the point is in, counting from 1, or 0 to have it worked out from z
	l: number('Layer').int('Layer must be a whole number').min(0, 'Layer cannot be negative'),
});
/** The points have to lie in layers that exist, so the rules depend on the structure. */
export const Points = (layers: number) =>
	z
		.array(
			Point.extend({
				l: Point.shape.l.max(Math.max(layers, 1), 'There is no such layer'),
			}),
		)
		.min(1);
export type Point = z.infer<typeof Point>;
export type Points = z.infer<ReturnType<typeof Points>>;
export type PointRow = Editable<Point>;
export const newPoint = (): PointRow => ({ x: null, y: null, z: null, l: null });

/**
 * The layer that a point at depth `z` belongs to. On an interface the point can be
 * in either layer, so `layer` is kept if the depth allows it; otherwise the answer
 * is the layer that the depth falls in. Returns `layer` unchanged while that cannot
 * be worked out (no depth yet, or a structure that is still being entered).
 */
export function layerAt(z: number | null, layer: number | null, layers: LayerRow[]) {
	const depth = nan(z);
	let top = 0;
	let found: number | null = null;
	for (let j = 0; j < layers.length; j++) {
		const t = nan(layers[j].t);
		// zero thickness means that the layer has no bottom
		if (layer === j + 1 && depth >= top && (t === 0 || depth <= top + t)) return layer;
		if (found === null && depth >= top && (t === 0 || depth < top + t)) found = j + 1;
		top += t;
	}
	return found ?? layer;
}

// ---- Deflection bowls

const Deflection = z.object({
	// offset from the load in mm
	pos: number('Position'),
	// measured deflection in mm
	obs: number('Measured deflection'),
});
export const Bowl = z.object({
	points: z.array(Deflection).min(1),
});
export type Bowl = z.infer<typeof Bowl>;
export type BowlRow = { points: Editable<z.infer<typeof Deflection>>[] };
export const newDeflection = (): BowlRow['points'][number] => ({ pos: null, obs: null });

/** How a calculated bowl compares with the measured one, formatted for display. */
export type BowlFit = {
	/** calculated deflection at each point */
	cal: string[];
	/** measured less calculated deflection at each point */
	err: string[];
	/** root of the sum of the squared errors */
	rms: string;
};
export const noFit: BowlFit = { cal: [], err: [], rms: '' };

export function fitBowl(bowl: Bowl, calculated: number[]): BowlFit {
	let sum = 0;
	const fit: BowlFit = { cal: [], err: [], rms: '' };
	for (let i = 0; i < bowl.points.length; i++) {
		const e = bowl.points[i].obs - calculated[i];
		fit.cal.push(calculated[i].toFixed(4));
		fit.err.push(e.toFixed(4));
		sum += e * e;
	}
	fit.rms = Math.sqrt(sum).toFixed(4);
	return fit;
}

// ---- The example

/*
 * What the calculators show to someone who has not entered anything yet: a falling
 * weight deflectometer test (40 kN on a plate of 150 mm radius) on 150 mm of asphalt
 * over 300 mm of granular base. The bowl is the one that moduli of 3000, 300 and
 * 100 MPa give, and the moduli in the structure are a first guess at them, so
 * there is something for the back-calculation to find.
 */
export const exampleLayers = (): LayerRow[] => [
	{ t: 150, e: 2000, v: 0.35, s: 1 },
	{ t: 300, e: 400, v: 0.35, s: 1 },
	{ t: 0, e: 80, v: 0.35, s: 1 },
];
export const exampleLoads = (): LoadRow[] => [{ x: 0, y: 0, l: 40, p: null, a: 150, c: '' }];
/** Under the load: at the surface, the bottom of the asphalt and the top of the subgrade. */
export const examplePoints = (): PointRow[] => [
	{ x: 0, y: 0, z: 0, l: 1 },
	{ x: 0, y: 0, z: 150, l: 1 },
	{ x: 0, y: 0, z: 450, l: 3 },
];
export const exampleBowl = (): BowlRow => ({
	points: [
		{ pos: 0, obs: 0.364 },
		{ pos: 200, obs: 0.295 },
		{ pos: 300, obs: 0.256 },
		{ pos: 450, obs: 0.209 },
		{ pos: 600, obs: 0.173 },
		{ pos: 900, obs: 0.125 },
		{ pos: 1200, obs: 0.095 },
		{ pos: 1500, obs: 0.076 },
	],
});

// ---- Settings

/** How the layered elastic calculation is done. */
export const Control = z.object({
	calc: z.enum(['exact', 'default', 'fast', 'quick', 'met', 'num']).catch('default'),
	// only calculate the vertical deflection
	vertical: z.boolean().catch(false),
});
export type Control = z.infer<typeof Control>;

/** The convergence controls for the back-calculation. */
export const Backcalc = z.object({
	precision: number('Precision'),
	noise: number('Noise'),
	tolerance: number('Tolerance'),
	max: number('Maximum iterations')
		.int('Maximum iterations must be a whole number')
		.gt(2, 'Maximum iterations must be more than 2'),
});
export type Backcalc = z.infer<typeof Backcalc>;
export type BackcalcRow = Editable<Backcalc>;
export const defaultBackcalc = (): Backcalc => ({
	precision: 1e-4,
	noise: 5e-4,
	tolerance: 1e-6,
	max: 6,
});
