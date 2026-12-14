import { persisted } from '#lib/forms.svelte.ts';
import {
	Backcalc,
	Bowl,
	Control,
	DcpExpected,
	DcpLayers,
	DcpSite,
	DcpTest,
	Layers,
	Loads,
	Points,
	defaultBackcalc,
	exampleBowl,
	exampleDcpExpected,
	exampleDcpLayers,
	exampleDcpSite,
	exampleDcpTest,
	exampleLayers,
	exampleLoads,
	examplePoints,
	resolveLoad,
	type BackcalcRow,
	type BowlRow,
	type DcpExpectedRow,
	type DcpLayerRow,
	type DcpTestRow,
	type LayerRow,
	type LoadRow,
	type PointRow,
} from '#lib/model.ts';

// Everything the user enters. It is shared between the calculators, so a structure
// entered on one page is there on the others, and it is kept in localStorage. Until
// something has been entered, it is the example.

export const layers = persisted<LayerRow[], Layers>('layers', () => Layers, exampleLayers);

export const loads = persisted<LoadRow[], Loads>('loads', () => Loads, exampleLoads);
// make sure that the computed part of each load agrees with the other two
for (const load of loads.value) resolveLoad(load);

export const points = persisted<PointRow[], Points>(
	'points',
	() => Points(layers.value.length),
	examplePoints,
);

export const bowl = persisted<BowlRow, Bowl>('bowl', () => Bowl, exampleBowl);

export const control = persisted<Control, Control>(
	'control',
	() => Control,
	() => Control.parse({}),
);

export const backcalc = persisted<BackcalcRow, Backcalc>(
	'backcalc',
	() => Backcalc,
	defaultBackcalc,
);

// The dynamic cone penetrometer test, which has nothing in common with the rest.

export const dcpSite = persisted<DcpSite, DcpSite>('dcp.site', () => DcpSite, exampleDcpSite);

export const dcpLayers = persisted<DcpLayerRow[], DcpLayers>(
	'dcp.layers',
	() => DcpLayers,
	exampleDcpLayers,
);

export const dcpExpected = persisted<DcpExpectedRow[], DcpExpected>(
	'dcp.expected',
	() => DcpExpected,
	exampleDcpExpected,
);

export const dcpTest = persisted<DcpTestRow, DcpTest>('dcp.test', () => DcpTest, exampleDcpTest);
