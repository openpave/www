<script lang="ts">
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { layerAt, newPoint } from '#lib/model.ts';
import { layers, points } from '#lib/state.svelte.ts';

const fields: Field[] = [
	{ id: 'x', label: 'X (mm)', step: 0.1 },
	{ id: 'y', label: 'Y (mm)', step: 0.1 },
	{ id: 'z', label: 'Z (mm)', min: 0, step: 0.1 },
	{ id: 'l', label: 'Layer', min: 0, step: 1 },
];

// Keep each point in a layer that its depth allows, filling the layer in when it
// has not been given. This follows changes to the structure as well as the points.
$effect(() => {
	for (const point of points.value) {
		const layer = layerAt(point.z, point.l, layers.value);
		if (layer !== point.l) point.l = layer;
	}
});
</script>

<form id="positions" onsubmit={(event) => event.preventDefault()}>
	<InputTable
		name="positions"
		rowLabel="Point"
		fields={fields}
		bind:rows={points.value}
		error={(row, id) => points.error(row, id)}
		onadd={(index) => points.value.splice(index, 0, newPoint())}
		onremove={(index) => points.value.splice(index, 1)}
	/>
</form>
