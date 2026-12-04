<script lang="ts" module>
export type Field = {
	/** key of the value within a row */
	id: string;
	/** column heading (may contain HTML) */
	label: string;
	min?: number;
	max?: number;
	step?: number;
	/** shown but never editable, e.g. a value computed from the other columns */
	readonly?: boolean;
};
</script>

<script lang="ts">
import type { Snippet } from 'svelte';
import { Button } from '#lib/components/ui/button/index.js';

/*
 * An editable table of numbers, where rows can be added and removed. The inputs are
 * plain form controls named `{name}.{row}.{field}`; the form library that owns the
 * surrounding <form> reads and writes them by that name.
 */
let {
	name,
	rowLabel,
	fields,
	count,
	fixed = false,
	computed,
	onadd,
	onremove,
	footer,
}: {
	/** path of the array within the form data */
	name: string;
	/** what a row is called, e.g. "Layer" */
	rowLabel: string;
	fields: Field[];
	/** number of rows */
	count: number;
	/** show the values without allowing any editing */
	fixed?: boolean;
	/** marks an editable cell whose value is currently being derived for the user */
	computed?: (row: number, id: string) => boolean;
	/** insert a new row before the given index */
	onadd: (index: number) => void;
	onremove: (index: number) => void;
	/** extra rows for the end of the table body */
	footer?: Snippet;
} = $props();

const button =
	'border-brand-500/50 hover:bg-sun-500 disabled:bg-brand-500/10 text-sm font-bold disabled:opacity-100';
</script>

<table class="input">
	<thead>
		<tr>
			<th>{rowLabel}</th>
			{#each fields as fld (fld.id)}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
				<th>{@html fld.label}</th>
			{/each}
			<th class="w-6 px-0!"></th>
			<td class="border-none align-bottom md:w-6 md:px-0!">
				<Button
					variant="secondary"
					size="icon-xs"
					class="{button} md:relative md:top-4 md:ml-1"
					aria-label="Add {rowLabel.toLowerCase()} at the start"
					disabled={fixed}
					onclick={() => onadd(0)}
				>
					+
				</Button>
			</td>
		</tr>
	</thead>
	<tbody>
		<!-- eslint-disable-next-line svelte/require-each-key -- rows are identified by position -->
		{#each { length: count }, index}
			<tr>
				<td><span class="label">{rowLabel}&nbsp;</span>{index + 1}</td>
				{#each fields as { id, label, min, max, step, readonly } (id)}
					<td>
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
						<label for="{name}.{index}.{id}">{@html label}</label>
						{#if fixed || readonly}
							<input
								type="text"
								id="{name}.{index}.{id}"
								name="{name}.{index}.{id}"
								disabled
							/>
						{:else}
							<input
								class={computed?.(index, id) ? 'computed' : ''}
								type="number"
								min={min ?? ''}
								max={max ?? ''}
								step={step ?? ''}
								id="{name}.{index}.{id}"
								name="{name}.{index}.{id}"
								required
							/>
						{/if}
					</td>
				{/each}
				<td class="md:w-6 md:px-0!">
					<Button
						variant="secondary"
						size="icon-xs"
						class={button}
						aria-label="Remove {rowLabel.toLowerCase()} {index + 1}"
						disabled={fixed || count <= 1}
						onclick={() => onremove(index)}
					>
						-
					</Button>
				</td>
				<td class="md:w-6 md:px-0!">
					<Button
						variant="secondary"
						size="icon-xs"
						class="{button} md:relative md:top-4 md:ml-1"
						aria-label="Add {rowLabel.toLowerCase()} after {index + 1}"
						disabled={fixed}
						onclick={() => onadd(index + 1)}
					>
						+
					</Button>
				</td>
			</tr>
		{/each}
		{@render footer?.()}
	</tbody>
</table>
