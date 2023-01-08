<script lang="ts">
import { onMount, createEventDispatcher } from 'svelte';

import { createForm } from 'felte';
import type * as yup from 'yup';
import reporter from '@felte/reporter-tippy';
import { validator } from '@felte/validator-yup';
import { BowlSchema, storeBowl } from '$lib/stores';

export let fixed: boolean = false;
export let bowl: yup.InferType<typeof BowlSchema> = BowlSchema.getDefault();
const dispatch = createEventDispatcher();
export let Fields = [
	{ id: 'pos', label: 'X Pos (mm)', min: undefined, max: undefined, step: 0.1 },
	{ id: 'obs', label: 'Measured deflection (mm)', min: undefined, max: undefined, step: 0.0001 },
	{ id: 'cal', label: 'Calculated deflection (mm)', min: 0, max: undefined, step: 0.0001 },
	{ id: 'err', label: 'Error (mm)', min: undefined, max: undefined, step: 0.0001 },
];

const { form, validate, data, isValid, setFields, addField, unsetField } = createForm({
	onSubmit() {},
	initialValues: (fixed ? bowl : $storeBowl),
	debounce: [validator({ schema: BowlSchema }), reporter()],
});

$: {
	if ($isValid && !fixed) {
		storeBowl.set($data);
	}
}
onMount(validate);
export { isValid as ready };
export { setFields };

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
		<table class="input">
			<thead>
				<tr>
					<th class="border-b border-primary-500 border-opacity-50">Point</th>
					{#each Fields as fld}
						<th class="border-b border-primary-500 border-opacity-50"
							>{@html fld.label}</th>
					{/each}
					<th class="md:!px-0 md:w-6" /><td class="md:!px-0 md:w-6 align-bottom"
						><button
							class="md:relative md:ml-1 md:top-4"
							type="button"
							disabled={fixed}
							on:click={() => {
								addPos(0);
							}}>+</button
						></td>
				</tr>
			</thead>
			<tbody>
				{#each $data.points ?? [] as pos, index}
					<tr>
						<td><span class="label">Point&nbsp;</span>{index + 1}</td>
						{#each Fields as { id, label, ...rest }}
							<td
								><label for="points.{index}.{id}">{label}</label>
								{#if fixed || id === 'cal' || id === 'err'}
									<input
										class="text-right w-16"
										type="text"
										id="points.{index}.{id}"
										name="points.{index}.{id}"
										disabled />
								{:else}
									<input
										type="number"
										min={rest.min !== undefined ? rest.min : ''}
										max={rest.max !== undefined ? rest.max : ''}
										step={rest.step !== undefined ? rest.step : ''}
										name="points.{index}.{id}"
										id="points.{index}.{id}"
										required />
								{/if}
							</td>
						{/each}
						<td class="md:!px-0 md:w-6"
							><button
								type="button"
								disabled={fixed ||
									!$data ||
									!$data.points ||
									$data.points.length <= 1}
								on:click={() => {
									removePos(index);
								}}>-</button
							></td>
						<td class="md:!px-0 md:w-6"
							><button
								class="md:relative ml-1 md:top-4"
								type="button"
								disabled={fixed}
								on:click={() => {
									addPos(index + 1);
								}}>+</button
							></td>
					</tr>
				{/each}
				<tr>
					<td class="border-none"><span class="label" />Error</td>
					{#each Fields as fld}
						<td class="border-none">
							{#if fld.id === 'err'}
								<input
									class="text-right w-16"
									type="text"
									id="rms"
									name="rms"
									disabled />
							{:else if fld.id === 'pos' && !fixed}
								<button
									class="md:relative w-auto px-1"
									type="button"
									on:click={() => dispatch('fixate')}>snapshot</button>
							{/if}
						</td>
					{/each}
					<td class="border-none md:!px-0 md:w-6" />
					<td class="md:!px-0 md:w-6" />
				</tr>
			</tbody>
		</table>
	</div>
</form>

<style>
</style>
