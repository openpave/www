<script lang="ts">
import { onMount } from 'svelte';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import * as yup from 'yup';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { LoadSchema, storeLoads, type LoadType } from '#lib/stores.ts';

const fields: Field[] = [
	{ id: 'x', label: 'X (mm)', step: 0.1 },
	{ id: 'y', label: 'Y (mm)', step: 0.1 },
	{ id: 'l', label: 'Load (kN)', min: 0, step: 0.1 },
	{ id: 'p', label: 'Pressure (kPa)', min: 0, step: 0.1 },
	{ id: 'a', label: 'Radius (mm)', min: 0, step: 0.1 },
];

let {
	loads = $bindable(),
	ready = $bindable(false),
}: {
	/** the current values */
	loads?: LoadType[];
	/** whether the current values are valid */
	ready?: boolean;
} = $props();

const { form, validate, data, isValid, setFields, addField, unsetField } = createForm({
	extend: [validator({ schema: yup.object({ loads: LoadSchema }) }), reporter()],
	onSubmit() {},
	initialValues: {
		loads: $storeLoads,
	},
	// A load is defined by any two of load, pressure and radius; the third is
	// computed, and `c` records which one that is.
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	transform: (form: any) => {
		const values = form.loads;
		for (let i = 0; i < values.length; i++) {
			let l = values[i].l ?? NaN;
			let p = values[i].p ?? NaN;
			let a = values[i].a ?? NaN;
			let c = values[i].c;
			switch (c) {
				case 'l':
					l = NaN;
					if (isNaN(p) || isNaN(a)) c = '';
					break;
				case 'p':
					p = NaN;
					if (isNaN(l) || isNaN(a)) c = '';
					break;
				case 'a':
					a = NaN;
					if (isNaN(l) || isNaN(p)) c = '';
					break;
				default:
			}
			if (!isNaN(l) && !isNaN(p) && !isNaN(a) && c == '') {
				l = NaN;
			}
			if (isNaN(a) && !isNaN(l) && !isNaN(p)) {
				a = Math.sqrt(l / p / Math.PI) * 1000;
				c = 'a';
				if (a != values[i].a)
					setTimeout(() => {
						setFields(`loads[${i}].a`, a);
					}, 0);
			}
			if (isNaN(l) && !isNaN(p) && !isNaN(a)) {
				l = p * Math.PI * (a / 1000) ** 2;
				c = 'l';
				if (l != values[i].l)
					setTimeout(() => {
						setFields(`loads[${i}].l`, l);
					}, 0);
			}
			if (isNaN(p) && !isNaN(l) && !isNaN(a)) {
				p = l / (Math.PI * (a / 1000) ** 2);
				c = 'p';
				if (p != values[i].p)
					setTimeout(() => {
						setFields(`loads[${i}].p`, p);
					}, 0);
			}
			values[i] = { x: values[i].x, y: values[i].y, l: l, p: p, a: a, c: c };
		}
		form.loads = values;
		return form;
	},
});

$effect(() => {
	const current = structuredClone($data.loads) as LoadType[];
	loads = current;
	if ($isValid) storeLoads.set(current);
});
$effect(() => {
	ready = $isValid;
});
onMount(validate);

function removeLoad(index: number) {
	if ($data.loads.length <= 1) return;
	unsetField(`loads.${index}`);
}

function addLoad(index: number) {
	addField(`loads`, LoadSchema.getDefault()[0], index);
}
</script>

<form id="loads" use:form>
	<InputTable
		name="loads"
		rowLabel="Load"
		fields={fields}
		count={$data.loads?.length ?? 0}
		computed={(row, id) => id == $data.loads[row]?.c}
		onadd={addLoad}
		onremove={removeLoad}
	/>
</form>
