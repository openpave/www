<script lang="ts">
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { newLoad, resolveLoad } from '#lib/model.ts';
import { loads } from '#lib/state.svelte.ts';

const fields: Field[] = [
	{ id: 'x', label: 'X (mm)', step: 0.1 },
	{ id: 'y', label: 'Y (mm)', step: 0.1 },
	{ id: 'l', label: 'Load (kN)', min: 0, step: 0.1 },
	{ id: 'p', label: 'Pressure (kPa)', min: 0, step: 0.1 },
	{ id: 'a', label: 'Radius (mm)', min: 0, step: 0.1 },
];
</script>

<form id="loads" onsubmit={(event) => event.preventDefault()}>
	<InputTable
		name="loads"
		rowLabel="Load"
		fields={fields}
		bind:rows={loads.value}
		error={(row, id) => loads.error(row, id)}
		computed={(row, id) => id === loads.value[row].c}
		oninput={(row, id) => resolveLoad(loads.value[row], id)}
		onadd={(index) => loads.value.splice(index, 0, newLoad())}
		onremove={(index) => loads.value.splice(index, 1)}
	/>
</form>
