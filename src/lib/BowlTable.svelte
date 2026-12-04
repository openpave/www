<script lang="ts">
import { onMount, untrack } from 'svelte';
import { createForm } from 'felte';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { Button } from '#lib/components/ui/button/index.js';
import { BowlSchema, storeBowl, type BowlType } from '#lib/stores.ts';

/*
 * A deflection bowl: measured deflections at a number of offsets from the load,
 * beside the deflections calculated for the current layers and the error between
 * the two. The calculated columns are filled in by the page, through `setFields`.
 */
const fields: Field[] = [
	{ id: 'pos', label: 'X Pos (mm)', step: 0.1 },
	{ id: 'obs', label: 'Measured deflection (mm)', step: 0.0001 },
	{ id: 'cal', label: 'Calculated deflection (mm)', min: 0, step: 0.0001, readonly: true },
	{ id: 'err', label: 'Error (mm)', step: 0.0001, readonly: true },
];

let {
	bowl,
	ready = $bindable(false),
	fixed = false,
	onfixate,
}: {
	/** with `fixed`, the values to show */
	bowl?: BowlType;
	/** whether the current values are valid */
	ready?: boolean;
	/** show a snapshot that cannot be edited and is not saved */
	fixed?: boolean;
	/** if given, offer a button that asks for a snapshot of the current state */
	onfixate?: () => void;
} = $props();

// A snapshot starts from the values it was given; otherwise from the saved ones.
const initial = untrack(() => (fixed && bowl ? $state.snapshot(bowl) : $storeBowl));
const felte = createForm({
	onSubmit() {},
	initialValues: initial,
	extend: [validator({ schema: BowlSchema }), reporter()],
});
const { form, validate, data, isValid, addField, unsetField } = felte;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const setFields = felte.setFields as (...args: any[]) => void;

$effect(() => {
	const current = structuredClone($data) as BowlType;
	if ($isValid && !fixed) storeBowl.set(current);
});
$effect(() => {
	ready = $isValid;
});
onMount(validate);

function removePos(index: number) {
	if ($data.points.length <= 1) return;
	unsetField(`points.${index}`);
}

function addPos(index: number) {
	addField(`points`, BowlSchema.getDefault().points[0], index);
}
</script>

<form id="results" use:form>
	<div class="results">
		<InputTable
			name="points"
			rowLabel="Point"
			fields={fields}
			count={$data.points?.length ?? 0}
			fixed={fixed}
			onadd={addPos}
			onremove={removePos}
		>
			{#snippet footer()}
				<tr>
					<td class="border-none"><span class="label"></span>Error</td>
					{#each fields as fld (fld.id)}
						<td class="border-none">
							{#if fld.id === 'err'}
								<input type="text" id="rms" name="rms" disabled />
							{:else if fld.id === 'pos' && !fixed && onfixate}
								<Button
									variant="secondary"
									size="xs"
									class="border-brand-500/50 text-sm font-bold hover:bg-sun-500"
									onclick={onfixate}
								>
									snapshot
								</Button>
							{/if}
						</td>
					{/each}
					<td class="border-none md:w-6 md:px-0!"></td>
					<td class="md:w-6 md:px-0!"></td>
				</tr>
			{/snippet}
		</InputTable>
	</div>
</form>
