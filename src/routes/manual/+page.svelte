<script lang="ts">
import { onMount } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import BowlTable from '#lib/BowlTable.svelte';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import { addLayers, addLoads, debouncePromise } from '#lib/calc.ts';
import { Form } from '#lib/forms.svelte.ts';
import { Bowl, Layers, fitBowl, noFit } from '#lib/model.ts';
import type { BowlFit, BowlRow, Layer, LayerRow, Load } from '#lib/model.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { bowl, layers, loads } from '#lib/state.svelte.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

// how well the structure being tried reproduces the measured bowl
let fit: BowlFit = $state.raw(noFit);

// snapshots of earlier attempts, kept on screen for comparison
type Snapshot = {
	layers: Form<LayerRow[], unknown>;
	bowl: Form<BowlRow, unknown>;
	fit: BowlFit;
};
let snapshots: Snapshot[] = $state.raw([]);
let open = $state(['loads', 'results']);

/** The surface deflection at each point of the bowl, for these layers and loads. */
function computeDeflections(layers: Layer[], loads: Load[], bowl: Bowl) {
	const LE = new openpave.LEsystem();
	addLayers(LE, layers);
	addLoads(openpave, LE, loads);
	for (const point of bowl.points) {
		const p = new openpave.point3d(point.pos, 0.0, 0.0);
		LE.addpoint(p);
		p.delete();
	}
	if (!LE.calculate(openpave.LEsystem.resulttype.disp)) throw 'calculate() failed!';
	const deflections: number[] = [];
	for (const point of bowl.points) {
		const p = new openpave.point3d(point.pos, 0.0, 0.0);
		const d = LE.result(p);
		deflections.push(d.result(openpave.pavedata.type.deflct, openpave.pavedata.direction.zz));
		p.delete();
	}
	LE.delete();
	return fitBowl(bowl, deflections);
}
const debounceCompute = debouncePromise(computeDeflections, 500);

function fixate() {
	if (!layers.data) return;
	const snapshot: Snapshot = {
		layers: new Form(() => Layers, structuredClone(layers.data)),
		bowl: new Form(() => Bowl, $state.snapshot(bowl.value)),
		fit,
	};
	snapshots = [...snapshots, snapshot];
	open.push(`snapshot-${snapshots.length}`);
}

// Recalculate whenever anything changes, once everything is valid.
$effect(() => {
	if (openpave && layers.data && loads.data && bowl.data) {
		debounceCompute(layers.data, loads.data, bowl.data)
			.then((r) => {
				fit = r;
			})
			.catch(() => {
				fit = noFit;
			});
	} else {
		// don't let a calculation that is still waiting bring back an old fit
		debounceCompute.cancel();
		fit = noFit;
	}
});
</script>

<div id="app-layerelastic" class="mx-auto max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable />
			</Accordion.Content>
		</Accordion.Item>
		<!-- eslint-disable-next-line svelte/require-each-key -- snapshots are only ever appended -->
		{#each snapshots as snapshot, index}
			<Accordion.Item value="snapshot-{index + 1}">
				<Accordion.Trigger>Snapshot {index + 1}</Accordion.Trigger>
				<Accordion.Content>
					<LayerTable form={snapshot.layers} fixed />
					<BowlTable form={snapshot.bowl} fit={snapshot.fit} fixed />
				</Accordion.Content>
			</Accordion.Item>
		{/each}
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable />
				<BowlTable fit={fit} onfixate={fixate} />
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
