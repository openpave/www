<script lang="ts">
import { onMount } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import BowlTable from '#lib/BowlTable.svelte';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import { addLayers, addLoads, debouncePromise } from '#lib/calc.ts';
import { fitBowl, noFit } from '#lib/model.ts';
import type { Backcalc, Bowl, BowlFit, Layer, Load } from '#lib/model.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { backcalc, bowl, layers, loads } from '#lib/state.svelte.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

// how well the back-calculated structure reproduces the measured bowl
let fit: BowlFit = $state.raw(noFit);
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
	// The moduli are used even if the back-calculation did not converge.
	system.backcalc();
	const moduli = layers.map((_, i) => system.layer(i).emod / 1000.0);
	const deflections = bowl.points.map((_, i) => system.deflection(i).calculated);
	system.delete();
	return { moduli, fit: fitBowl(bowl, deflections) };
}
const debounceCompute = debouncePromise(backcalculate, 500);

// Recalculate whenever anything changes, once everything is valid. The moduli that
// are found replace the ones in the layer table, which is itself a change, so the
// calculation runs again from there. Each run lands on very slightly different
// moduli, so differences too small to mean anything are ignored; otherwise it
// would never stop.
const SETTLED = 1e-6;
$effect(() => {
	if (openpave && layers.data && loads.data && bowl.data && backcalc.data) {
		debounceCompute(layers.data, loads.data, bowl.data, backcalc.data)
			.then((r) => {
				fit = r.fit;
				if (r.moduli.length !== layers.value.length) return;
				r.moduli.forEach((e, i) => {
					const old = layers.value[i].e;
					if (old === null || Math.abs(e - old) > SETTLED * Math.abs(old)) {
						layers.value[i].e = e;
					}
				});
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

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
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
