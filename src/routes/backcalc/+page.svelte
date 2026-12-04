<script lang="ts">
import { onMount } from 'svelte';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import * as yup from 'yup';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import BowlTable from '#lib/BowlTable.svelte';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import { addLoads, debouncePromise } from '#lib/calc.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { LayerSchema, LoadSchema, storeBackcalc, storeBowl } from '#lib/stores.ts';
import type { BackcalcType, BowlPointType, LayerType, LoadType } from '#lib/stores.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

let layers: LayerType[] | undefined = $state.raw();
let loads: LoadType[] | undefined = $state.raw();
let layersReady = $state(false);
let loadsReady = $state(false);
let resultsReady = $state(false);
let layerTable: LayerTable;
let bowlTable: BowlTable;
let open = $state(['layers', 'loads', 'results', 'settings']);

const BackcalcCtrl = yup.object({
	precision: yup.number().default(1e-4),
	noise: yup.number().default(5e-4),
	tolerance: yup.number().default(1e-6),
	max: yup.number().integer().moreThan(2).default(6),
});

// Start from the defaults if no settings have been saved yet.
if (!$storeBackcalc || !$storeBackcalc.max) {
	storeBackcalc.set(BackcalcCtrl.getDefault());
}
const { form, validate, data, isValid } = createForm({
	extend: [validator({ schema: BackcalcCtrl }), reporter()],
	onSubmit() {},
	initialValues: $storeBackcalc,
});

$effect(() => {
	storeBackcalc.set({
		precision: $data.precision,
		noise: $data.noise,
		tolerance: $data.tolerance,
		max: $data.max,
	});
});
onMount(validate);

type ResultType = { points: BowlPointType[]; layers: LayerType[]; rms: string };

function computeResults(
	layers: LayerType[],
	loads: LoadType[],
	points: BowlPointType[],
	ctrl: Partial<BackcalcType>,
): ResultType {
	if (!LayerSchema.isValidSync(layers)) return { points: points, layers: layers, rms: '' };
	if (!LoadSchema.isValidSync(loads)) return { points: points, layers: layers, rms: '' };
	const Bowl = new openpave.LEbackcalc();
	for (const l of layers) {
		Bowl.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
	addLoads(openpave, Bowl, loads);
	for (let i = 0; i < points.length; i++) {
		const p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		Bowl.adddefl(p, points[i].obs);
		p.delete();
	}
	Bowl.setup(ctrl.precision, ctrl.noise, ctrl.tolerance, ctrl.max);
	// The moduli are used even if the back-calculation did not converge.
	Bowl.backcalc();
	for (let i = 0; i < layers.length; i++) {
		layers[i].e = Bowl.layer(i).emod / 1000.0;
	}
	let rms = 0.0;
	for (let i = 0; i < points.length; i++) {
		const p = Bowl.deflection(i);
		points[i].cal = p.calculated.toFixed(4);
		const e = p.measured - p.calculated;
		points[i].err = e.toFixed(4);
		rms = rms + Math.pow(e, 2);
	}
	rms = Math.sqrt(rms);
	Bowl.delete();
	return { points: points, layers: layers, rms: rms.toFixed(4) };
}
const debounceCompute = debouncePromise(computeResults, 500);

// Write the back-calculated moduli into the layer table, and the calculated
// deflections and errors into the bowl table.
function updateBowl(r: ResultType) {
	const points = $storeBowl.points;
	if (!layers || r.layers.length !== layers.length || r.points.length !== points.length)
		return resetBowl();
	for (let i = 0; i < layers.length; i++) {
		if (layers[i].e !== r.layers[i].e)
			setTimeout(() => {
				layerTable.setFields(`layers[${i}].e`, r.layers[i].e, true);
			}, 0);
	}
	for (let i = 0; i < points.length; i++) {
		if (points[i].cal !== r.points[i].cal)
			setTimeout(() => {
				bowlTable.setFields(`points[${i}].cal`, r.points[i].cal);
			}, 0);
		if (points[i].err !== r.points[i].err)
			setTimeout(() => {
				bowlTable.setFields(`points[${i}].err`, r.points[i].err);
			}, 0);
	}
	if ($storeBowl.rms !== r.rms)
		setTimeout(() => {
			bowlTable.setFields(`rms`, r.rms);
		}, 0);
}
function resetBowl() {
	const points = $storeBowl.points;
	for (let i = 0; i < points.length; i++) {
		if (points[i].cal !== '')
			setTimeout(() => {
				bowlTable.setFields(`points[${i}].cal`, '');
			}, 0);
		if (points[i].err !== '')
			setTimeout(() => {
				bowlTable.setFields(`points[${i}].err`, '');
			}, 0);
	}
	if ($storeBowl.rms !== '')
		setTimeout(() => {
			bowlTable.setFields(`rms`, '');
		}, 0);
}

$effect(() => {
	if (openpave && layersReady && loadsReady && resultsReady && $isValid && layers && loads) {
		debounceCompute(
			structuredClone(layers),
			loads,
			structuredClone($storeBowl.points),
			$storeBackcalc,
		)
			.then((r) => {
				updateBowl(r);
			})
			.catch(() => {
				resetBowl();
			});
	} else {
		resetBowl();
	}
});
</script>

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="layers">
			<Accordion.Trigger>Layers</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable bind:this={layerTable} bind:layers={layers} bind:ready={layersReady} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable bind:loads={loads} bind:ready={loadsReady} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				<BowlTable bind:this={bowlTable} bind:ready={resultsReady} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="settings">
			<Accordion.Trigger>Settings</Accordion.Trigger>
			<Accordion.Content>
				<form id="controls" class="settings" use:form>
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
				</form>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
