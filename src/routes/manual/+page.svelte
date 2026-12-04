<script lang="ts">
import { onMount } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import BowlTable from '#lib/BowlTable.svelte';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import { addLoads, debouncePromise } from '#lib/calc.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { LayerSchema, LoadSchema, storeBowl } from '#lib/stores.ts';
import type { BowlPointType, BowlType, LayerType, LoadType } from '#lib/stores.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

let layers: LayerType[] | undefined = $state.raw();
let loads: LoadType[] | undefined = $state.raw();
let layersReady = $state(false);
let loadsReady = $state(false);
let bowlTable: BowlTable;

type ResultType = {
	dzz: number;
};

// snapshots of earlier attempts, kept on screen for comparison
type FixedT = {
	layers: LayerType[];
	bowl: BowlType;
};
let fixed: FixedT[] = $state([]);
let open = $state(['loads', 'results']);

function computeResults(layers: LayerType[], loads: LoadType[], points: BowlPointType[]) {
	const results: ResultType[] = [];
	if (!LayerSchema.isValidSync(layers)) return results;
	if (!LoadSchema.isValidSync(loads)) return results;
	const LE = new openpave.LEsystem();
	for (const l of layers) {
		LE.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
	addLoads(openpave, LE, loads);
	for (let i = 0; i < points.length; i++) {
		const p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		LE.addpoint(p);
		p.delete();
	}
	const rv = !LE.calculate(openpave.LEsystem.resulttype.disp);
	if (rv) throw 'calculate() failed!';
	for (let i = 0; i < points.length; i++) {
		const p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		const d = LE.result(p);
		results.push({
			dzz: d.result(openpave.pavedata.type.deflct, openpave.pavedata.direction.zz),
		});
		p.delete();
	}
	LE.delete();
	return results;
}
const debounceCompute = debouncePromise(computeResults, 500);

// Write the calculated deflections, and the error against the measured ones, into
// the bowl table.
function updateBowl(r: ResultType[]) {
	const points = $storeBowl.points;
	if (r.length !== points.length) return resetBowl();
	let rms = 0.0;
	for (let i = 0; i < points.length; i++) {
		rms += Math.pow(points[i].obs - r[i].dzz, 2);
		const cal = r[i].dzz.toFixed(4);
		const err = (points[i].obs - r[i].dzz).toFixed(4);
		if (points[i].cal !== cal || points[i].err !== err) {
			setTimeout(() => {
				bowlTable.setFields(`points[${i}].cal`, cal);
				bowlTable.setFields(`points[${i}].err`, err);
			}, 0);
		}
	}
	const total = Math.sqrt(rms).toFixed(4);
	if ($storeBowl.rms !== total)
		setTimeout(() => {
			bowlTable.setFields(`rms`, total);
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

function fixate() {
	if (!layers) return;
	const n = fixed.push({ layers: structuredClone(layers), bowl: structuredClone($storeBowl) });
	open.push(`snapshot-${n}`);
}

$effect(() => {
	if (openpave && layersReady && loadsReady && layers && loads) {
		debounceCompute(layers, loads, $storeBowl.points)
			.then((r) => {
				updateBowl(r);
			})
			.catch(() => {
				resetBowl();
			});
	} else resetBowl();
});
</script>

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable bind:loads={loads} bind:ready={loadsReady} />
			</Accordion.Content>
		</Accordion.Item>
		<!-- eslint-disable-next-line svelte/require-each-key -- snapshots are only ever appended -->
		{#each fixed as f, index}
			<Accordion.Item value="snapshot-{index + 1}">
				<Accordion.Trigger>Snapshot {index + 1}</Accordion.Trigger>
				<Accordion.Content>
					<LayerTable layers={f.layers} fixed />
					<BowlTable bowl={f.bowl} fixed />
				</Accordion.Content>
			</Accordion.Item>
		{/each}
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable bind:layers={layers} bind:ready={layersReady} />
				<BowlTable bind:this={bowlTable} onfixate={fixate} />
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
