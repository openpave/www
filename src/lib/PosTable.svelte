<script lang="ts">
import { onMount } from 'svelte';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import * as yup from 'yup';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { PointSchema, storeLayers, storePoints, type PointType } from '#lib/stores.ts';

const fields: Field[] = [
	{ id: 'x', label: 'X (mm)', step: 0.1 },
	{ id: 'y', label: 'Y (mm)', step: 0.1 },
	{ id: 'z', label: 'Z (mm)', min: 0, step: 0.1 },
	{ id: 'l', label: 'Layer', min: 0, step: 1 },
];

let {
	positions = $bindable(),
	ready = $bindable(false),
}: {
	/** the current values */
	positions?: PointType[];
	/** whether the current values are valid */
	ready?: boolean;
} = $props();

const { form, validate, data, isValid, setFields, addField, unsetField } = createForm({
	extend: [validator({ schema: yup.object({ positions: PointSchema }) }), reporter()],
	onSubmit() {},
	initialValues: {
		positions: $storePoints,
	},
	debounce: {},
	// Fill in the layer number from the depth when it has not been given.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	transform: (form: any) => {
		const layers = $storeLayers;
		const values = form.positions;
		for (let i = 0; i < values.length; i++) {
			let d = 0;
			const n = values[i].l;
			const z = values[i].z;
			for (let j = 0; j < layers.length; j++) {
				const t = layers[j].t;
				if (!Number.isInteger(n) || n < 0) {
					if (z >= d && (t == 0 || z < d + t)) {
						values[i].l = j + 1;
						setTimeout(() => {
							setFields(`positions[${i}].l`, j + 1);
						}, 0);
						break;
					}
				} else if (n == j + 1) {
					if (z < d || (t > 0 && z > d + t)) {
						values[i].l = -1;
						i--;
						break;
					}
				} else if (n == 0 || n > layers.length) {
					values[i].l = -1;
					i--;
					break;
				}
				d += t;
			}
		}
		form.positions = values;
		return form;
	},
});

$effect(() => {
	const current = structuredClone($data.positions) as PointType[];
	positions = current;
	if ($isValid) storePoints.set(current);
});
$effect(() => {
	ready = $isValid;
});
onMount(validate);

function removePos(index: number) {
	if ($data.positions.length <= 1) return;
	unsetField(`positions.${index}`);
}

function addPos(index: number) {
	addField(`positions`, PointSchema.getDefault()[0], index);
}
</script>

<form id="positions" use:form>
	<InputTable
		name="positions"
		rowLabel="Point"
		fields={fields}
		count={$data.positions?.length ?? 0}
		onadd={addPos}
		onremove={removePos}
	/>
</form>
