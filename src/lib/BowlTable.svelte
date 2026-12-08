<script lang="ts">
import { Button } from '#lib/components/ui/button/index.js';
import type { Form } from '#lib/forms.svelte.ts';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { newDeflection, noFit, type BowlFit, type BowlRow } from '#lib/model.ts';
import { bowl } from '#lib/state.svelte.ts';

/*
 * A deflection bowl: measured deflections at a number of offsets from the load,
 * beside the deflections calculated by the page and the error between the two.
 */
const fields: Field[] = [
	{ id: 'pos', label: 'X Pos (mm)', step: 0.1 },
	{ id: 'obs', label: 'Measured deflection (mm)', step: 0.0001 },
	{ id: 'cal', label: 'Calculated deflection (mm)', readonly: true },
	{ id: 'err', label: 'Error (mm)', readonly: true },
];

let {
	form = bowl,
	fit = noFit,
	fixed = false,
	onfixate,
	canfixate = true,
}: {
	/** the bowl to show; by default the one shared by the back-calculation pages */
	form?: Form<BowlRow, unknown>;
	/** the calculated deflections to show beside the measured ones */
	fit?: BowlFit;
	/** show it without allowing any editing */
	fixed?: boolean;
	/** if given, offer a button that asks for a snapshot of the current state */
	onfixate?: () => void;
	/** whether `fit` belongs to what is in the tables now, so that it can be kept */
	canfixate?: boolean;
} = $props();
</script>

<form id="results" onsubmit={(event) => event.preventDefault()}>
	<div class="results">
		<InputTable
			name="points"
			rowLabel="Point"
			fields={fields}
			bind:rows={form.value.points}
			fixed={fixed}
			display={(row, id) =>
				id === 'cal'
					? (fit.cal[row] ?? '')
					: id === 'err'
						? (fit.err[row] ?? '')
						: undefined}
			error={(row, id) => form.error('points', row, id)}
			onadd={(index) => form.value.points.splice(index, 0, newDeflection())}
			onremove={(index) => form.value.points.splice(index, 1)}
		>
			{#snippet footer()}
				<tr>
					<td class="border-none"><span class="label"></span>Error</td>
					{#each fields as fld (fld.id)}
						<td class="border-none">
							{#if fld.id === 'err'}
								<input type="text" id="rms" name="rms" value={fit.rms} disabled />
							{:else if fld.id === 'pos' && !fixed && onfixate}
								<Button
									variant="secondary"
									size="xs"
									class="border-brand-500/50 text-sm font-bold hover:bg-sun-400 hover:text-black"
									disabled={!canfixate}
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
