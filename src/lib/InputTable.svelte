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
import * as Tooltip from '#lib/components/ui/tooltip/index.js';

/*
 * An editable table of numbers, where rows can be added and removed.
 */
let {
	name,
	rowLabel,
	fields,
	rows = $bindable(),
	fixed = false,
	display,
	error,
	computed,
	oninput,
	onadd,
	onremove,
	footer,
}: {
	/** prefix for the names and ids of the inputs, which are `{name}.{row}.{field}` */
	name: string;
	/** what a row is called, e.g. "Layer" */
	rowLabel: string;
	fields: Field[];
	/** the values, one object per row with a number (or null, if empty) per field */
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	rows: Record<string, any>[];
	/** show the values without allowing any editing */
	fixed?: boolean;
	/** the text to show for a readonly field, if it is not simply the value in the row */
	display?: (row: number, id: string) => string | undefined;
	/** what is wrong with a value, if anything */
	error?: (row: number, id: string) => string | undefined;
	/** marks an editable cell whose value is currently being derived for the user */
	computed?: (row: number, id: string) => boolean;
	/** the user has changed a value */
	oninput?: (row: number, id: string) => void;
	/** insert a new row before the given index */
	onadd: (index: number) => void;
	onremove: (index: number) => void;
	/** extra rows for the end of the table body */
	footer?: Snippet;
} = $props();

// The input that has the keyboard focus, and the one under the pointer. A message
// about what is wrong with a value is shown while its input is either of these,
// so that it appears as soon as a value being typed becomes invalid.
let focused: string | null = $state(null);
let hovered: string | null = $state(null);

const button =
	'border-brand-500/50 hover:bg-sun-400 hover:text-black disabled:bg-brand-500/10 text-sm font-bold disabled:opacity-100';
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
		{#each rows as row, index}
			<tr>
				<td><span class="label">{rowLabel}&nbsp;</span>{index + 1}</td>
				{#each fields as { id, label, min, max, step, readonly } (id)}
					{@const message = error?.(index, id)}
					{@const key = `${index}.${id}`}
					<td>
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
						<label for="{name}.{index}.{id}">{@html label}</label>
						{#if fixed || readonly}
							<input
								type="text"
								id="{name}.{index}.{id}"
								name="{name}.{index}.{id}"
								value={display?.(index, id) ?? row[id] ?? ''}
								disabled
							/>
						{:else}
							<Tooltip.Root
								bind:open={
									() => !!message && (focused === key || hovered === key),
									() => {}
								}
							>
								<Tooltip.Trigger>
									{#snippet child({ props })}
										<input
											{...props}
											class={computed?.(index, id) ? 'computed' : ''}
											type="number"
											min={min}
											max={max}
											step={step}
											id="{name}.{index}.{id}"
											name="{name}.{index}.{id}"
											aria-invalid={message ? 'true' : undefined}
											bind:value={row[id]}
											onfocus={() => (focused = key)}
											onblur={() => (focused = null)}
											onpointerenter={() => (hovered = key)}
											onpointerleave={() => (hovered = null)}
											oninput={() => oninput?.(index, id)}
										/>
									{/snippet}
								</Tooltip.Trigger>
								<Tooltip.Content>{message}</Tooltip.Content>
							</Tooltip.Root>
						{/if}
					</td>
				{/each}
				<td class="md:w-6 md:px-0!">
					<Button
						variant="secondary"
						size="icon-xs"
						class={button}
						aria-label="Remove {rowLabel.toLowerCase()} {index + 1}"
						disabled={fixed || rows.length <= 1}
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
