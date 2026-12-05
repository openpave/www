<script lang="ts">
import type { Form } from '#lib/forms.svelte.ts';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { layerDepths, newLayer, type LayerRow } from '#lib/model.ts';
import { layers } from '#lib/state.svelte.ts';

const fields: Field[] = [
	{ id: 't', label: 'Thickness (mm)', min: 0, step: 0.1 },
	{ id: 'd', label: 'Depth (mm)', readonly: true },
	{ id: 'e', label: 'Elastic Modulus (MPa)', min: 0, step: 0.1 },
	{ id: 'v', label: "Poisson's Ratio", min: 0, max: 0.5, step: 0.01 },
	{ id: 's', label: 'Friction', min: 0, max: 1, step: 0.01 },
];

let {
	form = layers,
	fixed = false,
}: {
	/** the structure to show; by default the one shared by all of the calculators */
	form?: Form<LayerRow[], unknown>;
	/** show it without allowing any editing */
	fixed?: boolean;
} = $props();

const depths = $derived(layerDepths(form.value));
</script>

<form id="layers" onsubmit={(event) => event.preventDefault()}>
	<InputTable
		name="layers"
		rowLabel="Layer"
		fields={fields}
		bind:rows={form.value}
		fixed={fixed}
		display={(row, id) => (id === 'd' ? depths[row] : undefined)}
		error={(row, id) => form.error(row, id)}
		onadd={(index) => form.value.splice(index, 0, newLayer())}
		onremove={(index) => form.value.splice(index, 1)}
	/>
</form>
