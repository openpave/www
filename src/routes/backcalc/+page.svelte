<script lang="ts">
import { onMount } from 'svelte';
import type { Readable } from 'svelte/store';
import { AccordionGroup, AccordionItem } from '@brainandbones/skeleton';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import * as yup from 'yup';
import LayerTable from '$lib/LayerTable.svelte';
import LoadTable from '$lib/LoadTable.svelte';
import ResultsTable from './ResultsTable.svelte';
import { storeLayers, storeBackcalc, storeBowl } from '$lib/stores';
import { LayerSchema, LoadSchema } from '$lib/stores';
import type { LayerType, LoadType, BowlType } from '$lib/stores';

import OP from '$lib/openpave.js';
let openpave: any = null;
onMount(async () => {
	openpave = await OP();
});

let layers: LayerType[];
let loads: LoadType[];
let layersReady: Readable<boolean>;
let loadsReady: Readable<boolean>;
let resultsReady: Readable<boolean>;

const BackcalcCtrl = yup.object({
	precision: yup.number().default(1e-4),
	noise: yup.number().default(5e-4),
	tolerance: yup.number().default(1e-6),
	max: yup.number().integer().moreThan(2).default(6),
});

if (!$storeBackcalc || $storeBackcalc.max == 0) {
	storeBackcalc.set(BackcalcCtrl.getDefault());
}
const { form, validate, data, isValid } = createForm({
	extend: [validator({ schema: BackcalcCtrl }), reporter()],
	onSubmit(values, context) {
		// ...
	},
	initialValues: $storeBackcalc,
});

$: precision = $data.precision;
$: noise = $data.noise;
$: tolerance = $data.tolerance;
$: max = $data.max;
$: {
	storeBackcalc.set({ precision: precision, noise: noise, tolerance: tolerance, max: max });
}
onMount(validate);

function computeResults(
	layers: LayerType[],
	loads: LoadType[],
	points: BowlType[],
	ctrl: typeof $storeBackcalc,
) {
	if (!LayerSchema.isValidSync(layers)) return { points: points, layers: layers, rms: '' };
	if (!LoadSchema.isValidSync(loads)) return { points: points, layers: layers, rms: '' };
	let Bowl = new openpave.LEbackcalc();
	for (let l of layers) {
		Bowl.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
	for (let l of loads) {
		let p = new openpave.point2d(l.x, l.y);
		switch (l.c) {
			default:
			case 'l':
				Bowl.addload(p, 0.0, l.p, l.a);
				break;
			case 'p':
				Bowl.addload(p, 1e6 * l.l, 0.0, l.a);
				break;
			case 'a':
				Bowl.addload(p, 1e6 * l.l, l.p, 0.0);
				break;
		}
		p.delete();
	}
	for (let i = 0; i < points.length; i++) {
		let p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		Bowl.adddefl(p, points[i].obs);
		p.delete();
	}
	let rv: boolean = true;
	Bowl.setup(ctrl.precision, ctrl.noise, ctrl.tolerance, ctrl.max);
	rv = !Bowl.backcalc();
	//if (rv) throw 'backcalc() failed!';
	for (let i = 0; i < layers.length; i++) {
		layers[i].e = Bowl.layer(i).emod / 1000.0;
	}
	let rms = 0.0;
	for (let i = 0; i < points.length; i++) {
		let p = Bowl.deflection(i);
		points[i].cal = p.calculated.toFixed(4);
		let e = p.measured - p.calculated;
		points[i].err = e.toFixed(4);
		rms = rms + Math.pow(e, 2);
	}
	rms = Math.sqrt(rms);
	Bowl.delete();
	return Promise.resolve({ points: points, layers: layers, rms: rms.toFixed(4) });
}

function debouncePromise<T extends (...args: any[]) => any>(fn: T, wait: number) {
	let cancel = () => {};
	type ReturnT = Awaited<ReturnType<T>>;
	const ret = (...args: Parameters<T>): Promise<ReturnT> => {
		cancel();
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => {
				try {
					let ret = fn(...args);
					resolve(ret);
				} catch (err) {
					reject(err);
				}
			}, wait);
			cancel = () => {
				clearTimeout(timer);
			};
		});
	};
	return ret;
}
let debounceCompute = debouncePromise(computeResults, 500);

let setLayerFields: any;
let setBowlFields: any;
function updateBowl(r: any) {
	for (let i = 0; i < layers.length; i++) {
		if (layers[i].e !== r.layers[i].e)
			setTimeout(() => {
				setLayerFields(`layers[${i}].e`, r.layers[i].e, true);
			}, 0);
	}
	for (let i = 0; i < $storeBowl.points.length; i++) {
		if ($storeBowl.points[i].cal !== r.points[i].cal)
			setTimeout(() => {
				setBowlFields(`points[${i}].cal`, r.points[i].cal);
			}, 0);
		if ($storeBowl.points[i].err !== r.points[i].err)
			setTimeout(() => {
				setBowlFields(`points[${i}].err`, r.points[i].err);
			}, 0);
	}
	if ($storeBowl.rms !== r.rms)
		setTimeout(() => {
			setBowlFields(`rms`, r.rms);
		}, 0);
}
function resetBowl() {
	for (let i = 0; i < $storeBowl.points.length; i++) {
		if ($storeBowl.points[i].cal !== '')
			setTimeout(() => {
				setBowlFields(`points[${i}].cal`, '');
			}, 0);
		if ($storeBowl.points[i].err !== '')
			setTimeout(() => {
				setBowlFields(`points[${i}].err`, '');
			}, 0);
	}
	if ($storeBowl.rms !== '')
		setTimeout(() => {
			setBowlFields(`rms`, '');
		}, 0);
}

$: {
	if (openpave && openpave.ready && $layersReady && $loadsReady && $resultsReady && $isValid) {
		debounceCompute(structuredClone(layers), loads, structuredClone($storeBowl.points), $storeBackcalc)
			.then((r) => {
				updateBowl(r);
			})
			.catch(() => {
				resetBowl();
			});
	} else {
		resetBowl();
	}
}
</script>

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
	<AccordionGroup collapse={false}>
		<AccordionItem open={true}>
			<svelte:fragment slot="summary">Layers</svelte:fragment>
			<svelte:fragment slot="content"
				><LayerTable
					bind:layers={layers}
					bind:ready={layersReady}
					bind:setFields={setLayerFields} /></svelte:fragment>
		</AccordionItem>
		<AccordionItem open={true}>
			<svelte:fragment slot="summary">Loads</svelte:fragment>
			<svelte:fragment slot="content"
				><LoadTable bind:loads={loads} bind:ready={loadsReady} /></svelte:fragment>
		</AccordionItem>
		<AccordionItem
			open={!!(
				$storeBowl &&
				Array.isArray($storeBowl.points) &&
				$storeBowl.points.length > 0
			)}>
			<svelte:fragment slot="summary">Results</svelte:fragment>
			<svelte:fragment slot="content"
				><ResultsTable
					bind:setFields={setBowlFields}
					bind:ready={resultsReady} /></svelte:fragment>
		</AccordionItem>
		<AccordionItem open={true}>
			<svelte:fragment slot="summary">Settings</svelte:fragment>
			<svelte:fragment slot="content"
				><form id="controls" use:form>
					<span>
						<label for="precision">Precision (mm)</label>
						<input type="number" min="0.0" id="precision" name="precision" required />
					</span>
					<span>
						<label for="noise">Noise (mm)</label>
						<input type="number" min="0.0" id="noise" name="noise" required />
					</span>
					<span>
						<label for="tolerance">Tolerance (mm)</label>
						<input type="number" id="tolerance" name="tolerance" required />
					</span>
					<span>
						<label for="max">Maximum Iterations</label>
						<input type="number" min="3" step="1" id="max" name="max" required />
					</span>
				</form></svelte:fragment>
		</AccordionItem>
	</AccordionGroup>
</div>

<style>
</style>
