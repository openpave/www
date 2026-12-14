<script lang="ts">
import { onMount } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import { Button } from '#lib/components/ui/button/index.js';
import InputTable, { type Field } from '#lib/InputTable.svelte';
import { debouncePromise } from '#lib/calc.ts';
import { dcpReadings, newDcpExpected, newDcpLayer } from '#lib/model.ts';
import type { DcpExpected, DcpLayers, DcpSite, DcpTest } from '#lib/model.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { dcpExpected, dcpLayers, dcpSite, dcpTest } from '#lib/state.svelte.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	openpave = await OP();
});

const layerFields: Field[] = [{ id: 'd', label: 'Depth (mm)', min: 0, max: 800, step: 1 }];
const expectedFields: Field[] = [
	{ id: 'd', label: 'Depth (mm)', min: 0, max: 800, step: 1 },
	{ id: 'dn', label: 'DN (mm/blow)', min: 0, step: 0.1 },
];
const categories = ['A', 'B', 'C'];
const bases = [
	['granular', 'Granular'],
	['cemented', 'Cemented'],
];
const moistures = [
	['wet', 'Wet'],
	['moist', 'Moist'],
	['optimum', 'Optimum'],
	['dry', 'Dry'],
];

/** A layer of the test: its depths (mm), and the mean and deviation of its DN. */
type LayerResult = { top: number; bottom: number; mean: number; stddev: number };
type Result = {
	DSN800: number;
	B: number;
	A: number;
	defined: LayerResult[];
	redefined: LayerResult[];
	/** the check against the design catalogue, if there is some design traffic */
	design: {
		name: string;
		DSN800: number;
		layers: { top: number; bottom: number; mean: number; required: number; ok: boolean }[];
		ok: boolean;
	} | null;
	/** the plots, as SVG images */
	balance: string;
	strength: string;
	/** the report, as an HTML page */
	report: string;
};

let result = $state.raw<Result | null>(null);
// why there is no result, if the library would not analyse the test
let problem = $state('');
let open = $state(['test', 'layers', 'results']);

function analyse(test: DcpTest, layers: DcpLayers, expected: DcpExpected, site: DcpSite): Result {
	const readings = dcpReadings(test.readings, test.blows);
	if (typeof readings === 'string') throw new Error(readings);
	const model = expected.filter((l) => l.d !== null && l.dn !== null);
	// Anything that is left out is not used.
	const info = {
		...site,
		expectedDepth: model.length ? model.map((l) => l.d) : null,
		expectedDN: model.length ? model.map((l) => l.dn) : null,
	};
	const t = new openpave.DCPtest(
		readings.blows,
		readings.depth,
		layers.map((l) => l.d),
	);
	try {
		const layer = (redefined: boolean) =>
			Array.from({ length: t.layers(redefined) }, (_, i) => t.layer(redefined, i));
		return {
			DSN800: t.DSN800,
			B: t.B,
			A: t.A,
			defined: layer(false),
			redefined: layer(true),
			design: site.traffic === null ? null : t.design(site.traffic),
			balance: t.svg('balance', info),
			strength: t.svg('strength', info),
			report: t.html(info),
		};
	} finally {
		t.delete();
	}
}
const debounceAnalyse = debouncePromise(analyse, 500);

// Analyse the test again whenever anything changes, once everything is valid.
$effect(() => {
	const [test, layers, expected, site] = [
		dcpTest.data,
		dcpLayers.data,
		dcpExpected.data,
		dcpSite.data,
	];
	if (openpave && test && layers && expected && site) {
		debounceAnalyse(test, layers, expected, site)
			.then((r) => {
				result = r;
				problem = '';
			})
			.catch((e) => {
				result = null;
				problem = e instanceof Error ? e.message : 'The test could not be analysed.';
			});
	} else {
		result = null;
		problem = '';
	}
	// don't let an analysis that is still waiting bring back an old result, or run
	// once the page has been left
	return () => debounceAnalyse.cancel();
});

// The report is opened as a page of its own, which can be printed or saved.
let reportUrl = '';
function showReport() {
	if (!result) return;
	if (reportUrl) URL.revokeObjectURL(reportUrl);
	reportUrl = URL.createObjectURL(new Blob([result.report], { type: 'text/html' }));
	window.open(reportUrl, '_blank', 'noopener');
}
$effect(() => () => {
	if (reportUrl) URL.revokeObjectURL(reportUrl);
});

const fixed = (value: number, digits: number) => value.toFixed(digits);
const depths = (l: { top: number; bottom: number }) => `${fixed(l.top, 0)}–${fixed(l.bottom, 0)}`;
</script>

<svelte:head>
	<title>DCP Analysis - OpenPave.org</title>
	<meta
		name="description"
		content="Analyse a dynamic cone penetrometer (DCP) test in your browser: DSN800, the balance curve, layer strengths, statistically redefined layers and a check against the DCP-DN design catalogue."
	/>
</svelte:head>

{#snippet layerTable(title: string, layers: LayerResult[])}
	<div>
		<h3>{title}</h3>
		<table class="output">
			<thead>
				<tr>
					<th>Depth (mm)</th>
					<th>DN (mm/blow)</th>
					<th>Std. dev.</th>
				</tr>
			</thead>
			<tbody>
				{#each layers as l (l.bottom)}
					<tr>
						<td>{depths(l)}</td>
						<td>{fixed(l.mean, 2)}</td>
						<td>{fixed(l.stddev, 2)}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
{/snippet}

<div id="app-dcp" class="mx-auto max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="test">
			<Accordion.Trigger>Test</Accordion.Trigger>
			<Accordion.Content>
				<form class="settings test" onsubmit={(event) => event.preventDefault()}>
					<span>
						<label for="blows">Blows per reading</label>
						<input
							type="number"
							min="0"
							step="1"
							id="blows"
							name="blows"
							title={dcpTest.error('blows')}
							aria-invalid={dcpTest.error('blows') ? 'true' : undefined}
							bind:value={dcpTest.value.blows}
						/>
					</span>
					<label for="readings">Readings (mm)</label>
					<textarea
						id="readings"
						name="readings"
						rows="6"
						spellcheck="false"
						aria-invalid={dcpTest.error('readings') ? 'true' : undefined}
						aria-describedby="readings-help"
						bind:value={dcpTest.value.readings}></textarea>
					<p id="readings-help" class="text-muted-foreground" role="status">
						{#if dcpTest.error('readings')}
							<span class="text-destructive">{dcpTest.error('readings')}.</span>
						{:else}
							Type or paste the readings, starting with the one before any blows.
							Where a layer was drilled through, enter its DN (mm/blow) as a negative
							number in place of a reading. A test which stops before 800 mm is
							carried on down at its last DN.
						{/if}
					</p>
				</form>
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="layers">
			<Accordion.Trigger>Layers</Accordion.Trigger>
			<Accordion.Content>
				<div class="flex flex-wrap gap-x-12 gap-y-4">
					<form class="grow basis-56" onsubmit={(event) => event.preventDefault()}>
						<h3>User defined layers</h3>
						<InputTable
							name="dcplayers"
							rowLabel="Layer"
							fields={layerFields}
							bind:rows={dcpLayers.value}
							error={(row, id) => dcpLayers.error(row, id)}
							onadd={(index) => dcpLayers.value.splice(index, 0, newDcpLayer())}
							onremove={(index) => dcpLayers.value.splice(index, 1)}
						/>
					</form>
					<form class="grow basis-80" onsubmit={(event) => event.preventDefault()}>
						<h3>Expected pavement (optional)</h3>
						<InputTable
							name="dcpexpected"
							rowLabel="Layer"
							fields={expectedFields}
							bind:rows={dcpExpected.value}
							error={(row, id) => dcpExpected.error(row, id)}
							onadd={(index) => dcpExpected.value.splice(index, 0, newDcpExpected())}
							onremove={(index) => dcpExpected.value.splice(index, 1)}
						/>
					</form>
				</div>
				<p class="mt-2 text-muted-foreground">
					Each depth is to the bottom of the layer. The last user defined layer ends at
					800 mm.
				</p>
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				{#if result}
					<form class="settings" onsubmit={(event) => event.preventDefault()}>
						<span>
							<label for="dsn800">DSN<sub>800</sub> (blows)</label>
							<input
								id="dsn800"
								type="text"
								value={fixed(result.DSN800, 1)}
								disabled
							/>
						</span>
						<span>
							<label for="balance">Balance number (B)</label>
							<input id="balance" type="text" value={fixed(result.B, 1)} disabled />
						</span>
						<span>
							<label for="area-a">Area (A)</label>
							<input id="area-a" type="text" value={fixed(result.A, 0)} disabled />
						</span>
						<Button
							variant="secondary"
							size="xs"
							class="border-brand-500/50 text-sm font-bold hover:bg-sun-400 hover:text-black"
							onclick={showReport}
						>
							report
						</Button>
					</form>
					<div class="plots">
						<!-- eslint-disable svelte/no-at-html-tags -- the library draws these from numbers -->
						{@html result.balance}
						{@html result.strength}
						<!-- eslint-enable svelte/no-at-html-tags -->
					</div>
					<div class="flex flex-wrap gap-x-12 gap-y-4">
						{@render layerTable('User defined layers', result.defined)}
						{@render layerTable('Redefined layers', result.redefined)}
						{#if result.design}
							<div>
								<h3>
									Design check: {result.design.name} ({result.design.ok
										? 'OK'
										: 'too weak'})
								</h3>
								<table class="output">
									<thead>
										<tr>
											<th>Depth (mm)</th>
											<th>DN (mm/blow)</th>
											<th>Most allowed</th>
											<th></th>
										</tr>
									</thead>
									<tbody>
										{#each result.design.layers as l (l.bottom)}
											<tr>
												<td>{depths(l)}</td>
												<td>{fixed(l.mean, 2)}</td>
												<td>{fixed(l.required, 1)}</td>
												<td class={l.ok ? '' : 'font-bold'}>
													{l.ok ? 'OK' : 'Too weak'}
												</td>
											</tr>
										{/each}
										<tr>
											<td>DSN<sub>800</sub></td>
											<td>{fixed(result.DSN800, 1)}</td>
											<td>&ge; {fixed(result.design.DSN800, 0)}</td>
											<td
												class={result.DSN800 >= result.design.DSN800
													? ''
													: 'font-bold'}
											>
												{result.DSN800 >= result.design.DSN800
													? 'OK'
													: 'Too weak'}
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						{/if}
					</div>
				{:else}
					<p class="min-h-5 text-muted-foreground" role="status">
						{#if problem}
							<span class="text-destructive">{problem}</span>
						{:else if openpave}
							There are no results until the test and the layers are complete.
						{/if}
					</p>
				{/if}
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="site">
			<Accordion.Trigger>Site and design</Accordion.Trigger>
			<Accordion.Content>
				<form class="settings site" onsubmit={(event) => event.preventDefault()}>
					<span>
						<label for="traffic">Design traffic (million standard axles)</label>
						<input
							type="number"
							min="0"
							max="1"
							step="0.01"
							id="traffic"
							name="traffic"
							title={dcpSite.error('traffic')}
							aria-invalid={dcpSite.error('traffic') ? 'true' : undefined}
							bind:value={dcpSite.value.traffic}
						/>
					</span>
					<span>
						<label for="area">Area</label>
						<input type="text" id="area" name="area" bind:value={dcpSite.value.area} />
					</span>
					<span>
						<label for="road">Road</label>
						<input type="text" id="road" name="road" bind:value={dcpSite.value.road} />
					</span>
					<span>
						<label for="distance">Distance (km)</label>
						<input
							type="number"
							step="0.001"
							id="distance"
							name="distance"
							bind:value={dcpSite.value.distance}
						/>
					</span>
					<span>
						<label for="position">Position</label>
						<input
							type="text"
							id="position"
							name="position"
							bind:value={dcpSite.value.position}
						/>
					</span>
					<span>
						<label for="date">Date</label>
						<input type="date" id="date" name="date" bind:value={dcpSite.value.date} />
					</span>
					<span>
						<label for="category">Category</label>
						<select id="category" name="category" bind:value={dcpSite.value.category}>
							{#each categories as value (value)}
								<option value={value}>{value}</option>
							{/each}
						</select>
					</span>
					<span>
						<label for="base">Base</label>
						<select id="base" name="base" bind:value={dcpSite.value.base}>
							{#each bases as [value, label] (value)}
								<option value={value}>{label}</option>
							{/each}
						</select>
					</span>
					<span>
						<label for="moisture">Moisture</label>
						<select id="moisture" name="moisture" bind:value={dcpSite.value.moisture}>
							{#each moistures as [value, label] (value)}
								<option value={value}>{label}</option>
							{/each}
						</select>
					</span>
				</form>
				<p class="mt-2 text-muted-foreground">
					With a design traffic, the test is checked against the DCP-DN design catalogue
					for low volume roads, which is drawn in place of the expected pavement. The rest
					is for the report: the category sets the range which it shows for each layer (A:
					5% to 95%, B: 10% to 90%, C: 20% to 80%), and the moisture sets the structural
					capacity.
				</p>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>

<style>
h3 {
	font-family: var(--font-cond);
	font-weight: 600;
	margin-bottom: 0.25rem;
}
form.settings {
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	gap: 0.5rem 0.5rem;
}
form.test > label {
	flex-basis: 100%;
	font-weight: bold;
	font-size: 9pt;
	font-variant: small-caps;
}
form.test > textarea {
	flex-basis: 100%;
	max-width: 60ch;
}
form.test > p {
	flex-basis: 100%;
	max-width: 80ch;
}
.plots {
	display: flex;
	flex-wrap: wrap;
	gap: 1rem;
	margin: 1rem 0;
}
/* the plots are drawn 388 px wide, and are still legible at about two thirds of that */
.plots :global(svg) {
	flex: 1 1 260px;
	max-width: 480px;
	height: auto;
}
table.output {
	border-collapse: collapse;
	line-height: 1rem;
	font-variant-numeric: tabular-nums;
}
table.output th {
	font-family: var(--font-cond);
	font-weight: 600;
	vertical-align: bottom;
}
table.output th,
table.output td {
	border-bottom: 1px solid color-mix(in oklch, var(--color-brand-500) 50%, transparent);
	padding: 0.25rem 0.5rem;
	text-align: right;
}
</style>
