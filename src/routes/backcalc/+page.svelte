<script lang="ts">
import { onMount } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import BowlTable from '#lib/BowlTable.svelte';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import { addLayers, addLoads, debouncePromise } from '#lib/calc.ts';
import { fitBowl, noFit, rounded } from '#lib/model.ts';
import type { Backcalc, Bowl, BowlFit, Layer, Load } from '#lib/model.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { backcalc, bowl, layers, loads } from '#lib/state.svelte.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

// how well the back-calculated structure reproduces the measured bowl
let fit: BowlFit = $state.raw(noFit);
// whether the search for them converged, in words
let status = $state('');
let open = $state(['layers', 'loads', 'results', 'settings']);

const settings = [
	{ id: 'precision', label: 'Precision (mm)', min: 0 },
	{ id: 'noise', label: 'Noise (mm)', min: 0 },
	{ id: 'tolerance', label: 'Tolerance (mm)' },
	{ id: 'max', label: 'Maximum Iterations', min: 3, step: 1 },
] as const;

/**
 * Find the layer moduli (in MPa) that best reproduce the measured bowl, starting
 * from the moduli given, and how well they do.
 */
function backcalculate(layers: Layer[], loads: Load[], bowl: Bowl, ctrl: Backcalc) {
	const system = new openpave.LEbackcalc();
	addLayers(system, layers);
	addLoads(openpave, system, loads);
	for (const point of bowl.points) {
		const p = new openpave.point3d(point.pos, 0.0, 0.0);
		system.adddefl(p, point.obs);
		p.delete();
	}
	system.setup(ctrl.precision, ctrl.noise, ctrl.tolerance, ctrl.max);
	// The moduli are used even if the back-calculation did not converge: they are
	// the best that it found, and the page says which it was.
	const converged: boolean = system.backcalc();
	// (Rounded, as they go into the layer table: the search does not find them to
	// more figures than that.)
	const moduli = layers.map((_, i) => rounded(system.layer(i).emod / 1000.0));
	const deflections = bowl.points.map((_, i) => system.deflection(i).calculated);
	system.delete();
	return { moduli, converged, fit: fitBowl(bowl, deflections) };
}
const debounceCompute = debouncePromise(backcalculate, 500);

// Recalculate whenever anything changes, once everything is valid. The moduli that
// are found replace the ones in the layer table. That is itself a change, but not
// one to act on: the back-calculation has already converged, so `answered`
// remembers what the inputs look like with its answer in place.
let answered = '';
$effect(() => {
	const inputs = [layers.data, loads.data, bowl.data, backcalc.data] as const;
	const [structure, load, measured, ctrl] = inputs;
	if (openpave && structure && load && measured && ctrl) {
		if (JSON.stringify(inputs) === answered) return;
		debounceCompute(structure, load, measured, ctrl)
			.then((r) => {
				fit = r.fit;
				status = r.converged
					? 'The search converged.'
					: `The search did not converge within ${ctrl.max} iterations. These are the best moduli that it found.`;
				if (r.moduli.length !== layers.value.length) return;
				answered = JSON.stringify([
					structure.map((layer, i) => ({ ...layer, e: r.moduli[i] })),
					load,
					measured,
					ctrl,
				]);
				r.moduli.forEach((e, i) => (layers.value[i].e = e));
			})
			.catch(() => {
				fit = noFit;
				status = '';
			});
	} else {
		fit = noFit;
		status = '';
		answered = '';
	}
	// Don't let a calculation that is still waiting run once its inputs have
	// changed, or once the page has been left: its answer would be written into
	// the layer table, which the other pages share.
	return () => debounceCompute.cancel();
});
</script>

<svelte:head>
	<title>Back-calculation - OpenPave.org</title>
	<meta
		name="description"
		content="Back-calculate pavement layer moduli from a measured deflection bowl, such as one from a falling weight deflectometer, in your browser."
	/>
</svelte:head>

<div id="app-layerelastic" class="mx-auto max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="layers">
			<Accordion.Trigger>Layers</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				<BowlTable fit={fit} />
				<p id="converged" class="mt-2 min-h-5 text-muted-foreground" role="status">
					{status}
				</p>
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="settings">
			<Accordion.Trigger>Settings</Accordion.Trigger>
			<Accordion.Content>
				<form id="controls" class="settings" onsubmit={(event) => event.preventDefault()}>
					{#each settings as { id, label, ...limits } (id)}
						<span>
							<label for={id}>{label}</label>
							<input
								type="number"
								{...limits}
								id={id}
								name={id}
								title={backcalc.error(id)}
								aria-invalid={backcalc.error(id) ? 'true' : undefined}
								bind:value={backcalc.value[id]}
							/>
						</span>
					{/each}
				</form>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
