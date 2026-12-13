<script lang="ts">
import { onMount, untrack } from 'svelte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import PosTable from '#lib/PosTable.svelte';
import ResultsTable, { fields, type FieldType, type ResultType } from './ResultsTable.svelte';
import { addLayers, addLoads, debouncePromise } from '#lib/calc.ts';
import type { Control, Layer, Load, Point } from '#lib/model.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { control, layers, loads, points } from '#lib/state.svelte.ts';

let openpave: OpenPave = $state.raw(null);
onMount(async () => {
	const op = await OP();
	// Fill in the OpenPave result type and direction for each result column.
	let k: keyof FieldType;
	for (k in fields) {
		if (k.length < 3) continue;
		switch (k.charAt(0)) {
			case 'd':
				fields[k].type = op.pavedata.type.deflct;
				break;
			case 's':
				fields[k].type = op.pavedata.type.stress;
				break;
			case 'e':
				fields[k].type = op.pavedata.type.strain;
				fields[k].scale = 1e6;
				break;
		}
		// 'xx', 'yz', 'p1', 's3', ...
		fields[k].direction = op.pavedata.direction[k.substring(1)];
	}
	openpave = op;
});

let results: ResultType[] = $state.raw([]);

let open = $state(['layers', 'loads', 'positions', 'settings']);
$effect(() => {
	// Show the results as soon as there are some, and hide the empty panel otherwise.
	const has = results.length > 0;
	untrack(() => {
		if (has && !open.includes('results')) open = [...open, 'results'];
		else if (!has && open.includes('results')) open = open.filter((v) => v !== 'results');
	});
});

const methods = [
	['exact', 'Exact'],
	['default', 'Default'],
	['fast', 'Fast'],
	['quick', 'Quick'],
	['met', 'Boussinesq MET'],
	['num', 'Numerical MET'],
];

function computeResults(layers: Layer[], loads: Load[], points: Point[], ctrl: Control) {
	const results: ResultType[] = [];
	const LE = new openpave.LEsystem();
	addLayers(LE, layers);
	addLoads(openpave, LE, loads);
	for (const p of points) {
		const z = new openpave.point3d(p.x, p.y, p.z);
		if (p.l == 0) LE.addpoint(z);
		else LE.addpoint(z, p.l - 1);
		z.delete();
	}
	let rv: boolean;
	switch (ctrl.calc) {
		case 'default':
		default:
			rv = !LE.calculate(
				ctrl.vertical
					? openpave.LEsystem.resulttype.disp
					: openpave.LEsystem.resulttype.all,
			);
			break;
		case 'fast':
			rv = !LE.calculate(
				ctrl.vertical
					? openpave.LEsystem.resulttype.fastdisp
					: openpave.LEsystem.resulttype.fast,
			);
			break;
		case 'quick':
			rv = !LE.calculate(
				ctrl.vertical
					? openpave.LEsystem.resulttype.dirtydisp
					: openpave.LEsystem.resulttype.dirty,
			);
			break;
		case 'met':
			rv = !LE.calc_odemark();
			break;
		case 'num':
			rv = !LE.calc_fastnum();
			break;
		case 'exact':
			rv = !LE.calc_accurate();
			break;
	}
	if (rv) throw 'calculate() failed!';
	for (const p of points) {
		const z = new openpave.point3d(p.x, p.y, p.z);
		const d = p.l == 0 ? LE.result(z) : LE.result(z, p.l - 1);
		let k: keyof ResultType;
		const r = {} as ResultType;
		for (k in fields) {
			switch (k) {
				case 'x':
				case 'y':
				case 'z':
					r[k] = p[k];
					break;
				case 'l':
					r[k] = d.il + 1;
					break;
				default:
					r[k] = d.result(fields[k].type, fields[k].direction) * fields[k].scale;
					break;
			}
		}
		results.push(r);
		z.delete();
	}
	LE.delete();
	return results;
}
const debounceCompute = debouncePromise(computeResults, 500);

// Recalculate whenever anything changes, once everything is valid.
$effect(() => {
	if (openpave && layers.data && loads.data && points.data && control.data) {
		debounceCompute(layers.data, loads.data, points.data, control.data)
			.then((r) => {
				results = r;
			})
			.catch(() => {
				results = [];
			});
	} else {
		results = [];
	}
	// don't let a calculation that is still waiting bring back old results, or run
	// once the page has been left
	return () => debounceCompute.cancel();
});
</script>

<svelte:head>
	<title>Layer Elastic Calculator - OpenPave.org</title>
	<meta
		name="description"
		content="Calculate stresses, strains and deflections in a layered elastic pavement structure under any number of circular loads, in your browser."
	/>
</svelte:head>

<div id="app-layerelastic" class="mx-auto max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="layers">
			<Accordion.Trigger>Layers</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="positions">
			<Accordion.Trigger>Positions</Accordion.Trigger>
			<Accordion.Content>
				<PosTable />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="results">
			<Accordion.Trigger>Results</Accordion.Trigger>
			<Accordion.Content>
				<ResultsTable results={results} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="settings">
			<Accordion.Trigger>Settings</Accordion.Trigger>
			<Accordion.Content>
				<form id="controls" onsubmit={(event) => event.preventDefault()}>
					{#each methods as [value, label] (value)}
						<div>
							<input
								type="radio"
								id={value}
								name="calc"
								value={value}
								bind:group={control.value.calc}
							/>
							<label for={value}>{label}</label>
						</div>
					{/each}
					<div>
						<input
							type="checkbox"
							id="vertical"
							name="vertical"
							bind:checked={control.value.vertical}
						/>
						<label for="vertical">Vertical Deflection Only</label>
					</div>
				</form>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
