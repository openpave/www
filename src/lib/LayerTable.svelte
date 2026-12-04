<script lang="ts">
import { onMount, untrack } from 'svelte';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import * as yup from 'yup';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { LayerSchema, storeLayers, type LayerType } from '#lib/stores.ts';

const fields: Field[] = [
	{ id: 't', label: 'Thickness (mm)', min: 0, step: 0.1 },
	{ id: 'd', label: 'Depth (mm)', min: 0, step: 0.1, readonly: true },
	{ id: 'e', label: 'Elastic Modulus (MPa)', min: 0, step: 0.1 },
	{ id: 'v', label: "Poisson's Ratio", min: 0, max: 0.5, step: 0.01 },
	{ id: 's', label: 'Friction', min: 0, max: 1, step: 0.01 },
];

let {
	layers = $bindable(),
	ready = $bindable(false),
	fixed = false,
}: {
	/** the current values; with `fixed`, the values to show */
	layers?: LayerType[];
	/** whether the current values are valid */
	ready?: boolean;
	/** show a snapshot that cannot be edited and is not saved */
	fixed?: boolean;
} = $props();

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function computeDepth(obj: any, index: number, self: any): string {
	if (!obj || !self) return '';
	if (obj.t === 0 && index === self.length - 1) {
		if (index > 0 && computeDepth(self[index - 1], index - 1, self) === '') return '';
		return String.fromCharCode(8734); //&infin;
	}
	let d = 0;
	for (let i = 0; i <= index; i++) {
		const n = self[i].t;
		if (isNaN(n) || n == 0) return '';
		d += n;
	}
	return d.toFixed(1).replace(/[.][0]+$/, '');
}

// A snapshot starts from the values it was given; otherwise from the saved ones.
const initial = untrack(() => (fixed && layers ? $state.snapshot(layers) : $storeLayers));
const felte = createForm({
	extend: [validator({ schema: yup.object({ layers: LayerSchema }) }), reporter()],
	onSubmit() {},
	initialValues: {
		layers: initial,
	},
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	transform: (form: any) => {
		const values = form.layers;
		for (let i = 0; i < values.length; i++) {
			const v = values[i].d;
			const d = computeDepth(values[i], i, values);
			if (v != d) {
				values[i].d = d;
				setTimeout(() => {
					setFields(`layers[${i}].l`, d);
				}, 0);
				break;
			}
		}
		form.layers = values;
		return form;
	},
});
const { form, validate, data, isValid, addField, unsetField } = felte;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const setFields = felte.setFields as (...args: any[]) => void;

$effect(() => {
	const current = structuredClone($data.layers) as LayerType[];
	layers = current;
	if ($isValid && !fixed) storeLayers.set(current);
});
$effect(() => {
	ready = $isValid;
});
onMount(validate);

function removeLayer(index: number) {
	if ($data.layers.length <= 1) return;
	unsetField(`layers.${index}`);
}

function addLayer(index: number) {
	addField(`layers`, LayerSchema.getDefault()[0], index);
}
</script>

<form id="layers" use:form>
	<InputTable
		name="layers"
		rowLabel="Layer"
		fields={fields}
		count={$data.layers?.length ?? 0}
		fixed={fixed}
		onadd={addLayer}
		onremove={removeLayer}
	/>
</form>
