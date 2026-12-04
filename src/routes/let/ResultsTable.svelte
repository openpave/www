<script module lang="ts">
import type { OpenPave } from '#lib/openpave.js';

// One entry per column of the results. `type` and `direction` are the OpenPave
// enum values to ask for, which the page fills in once the library has loaded.
function field(label: string) {
	return { type: null as OpenPave, direction: null as OpenPave, scale: 1, label };
}
export const fields = {
	x: field('X (mm)'),
	y: field('Y (mm)'),
	z: field('Z (mm)'),
	l: field('Layer'),
	dxx: field('&delta;<sub>x</sub> (mm)'),
	dyy: field('&delta;<sub>y</sub> (mm)'),
	dzz: field('&delta;<sub>z</sub> (mm)'),
	sxx: field('&sigma;<sub>xx</sub> (kPa)'),
	syy: field('&sigma;<sub>yy</sub> (kPa)'),
	szz: field('&sigma;<sub>zz</sub> (kPa)'),
	sxy: field('&tau;<sub>xy</sub> (kPa)'),
	sxz: field('&tau;<sub>xz</sub> (kPa)'),
	syz: field('&tau;<sub>yz</sub> (kPa)'),
	exx: field('&epsilon;<sub>xx</sub> (&mu;&epsilon;)'),
	eyy: field('&epsilon;<sub>yy</sub> (&mu;&epsilon;)'),
	ezz: field('&epsilon;<sub>zz</sub> (&mu;&epsilon;)'),
	exy: field('&gamma;<sub>xy</sub> (&mu;&epsilon;)'),
	exz: field('&gamma;<sub>xz</sub> (&mu;&epsilon;)'),
	eyz: field('&gamma;<sub>yz</sub> (&mu;&epsilon;)'),
	sp1: field('&sigma;<sub>1</sub> (kPa)'),
	sp2: field('&sigma;<sub>2</sub> (kPa)'),
	sp3: field('&sigma;<sub>3</sub> (kPa)'),
	ss1: field('&tau;<sub>1</sub> (kPa)'),
	ss2: field('&tau;<sub>2</sub> (kPa)'),
	ss3: field('&tau;<sub>3</sub> (kPa)'),
	ep1: field('&epsilon;<sub>1</sub> (&mu;&epsilon;)'),
	ep2: field('&epsilon;<sub>2</sub> (&mu;&epsilon;)'),
	ep3: field('&epsilon;<sub>3</sub> (&mu;&epsilon;)'),
	es1: field('&gamma;<sub>1</sub> (&mu;&epsilon;)'),
	es2: field('&gamma;<sub>2</sub> (&mu;&epsilon;)'),
	es3: field('&gamma;<sub>3</sub> (&mu;&epsilon;)'),
};
export type FieldType = typeof fields;
export type ResultType = {
	[Property in keyof FieldType]: number;
};
</script>

<script lang="ts">
let { results }: { results: ResultType[] } = $props();
</script>

<!-- The table is turned on its side: one column per point, one row per result. -->
{#if results}
	<div class="results">
		<table class="vertical">
			<thead>
				<tr>
					<th>Point</th>
					{#each Object.entries(fields) as [id, fld] (id)}
						<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
						<th>{@html fld.label}</th>
					{/each}
				</tr>
			</thead>
			<tbody>
				<!-- eslint-disable-next-line svelte/require-each-key -- points are identified by position -->
				{#each results as r, index}
					<tr>
						<td>{index + 1}</td>
						{#each Object.entries(r) as [id, value] (id)}
							<td>
								{#if ['x', 'y', 'z'].includes(id)}
									{value.toFixed(2).replace(/[.][0]+$/, '')}
								{:else if id == 'l'}
									{value.toFixed(0)}
								{:else}
									{value.toPrecision(3).replace(/[.][0]+$/, '')}
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/if}

<style>
div.results {
	min-width: 240px;
	max-width: 68vw;
	white-space: nowrap;
	overflow-x: scroll;
}

table.vertical {
	width: min-content;
	border-collapse: collapse;
	display: flex;
	flex-direction: row;
}
table.vertical thead,
table.vertical tbody {
	display: inline-flex;
	flex-direction: row;
}
table.vertical tr {
	display: inline-flex;
	flex-direction: column;
	min-width: min-content;
}
table.vertical th {
	font-family: var(--font-cond);
	font-weight: 600;
}
table.vertical td,
table.vertical th {
	display: block;
	flex: 1;
	min-width: min-content;
	padding: 0.5rem;
	text-align: center;
	white-space: nowrap;
	border-bottom: 1px solid color-mix(in srgb, var(--color-brand-500) 50%, transparent);
}
</style>
