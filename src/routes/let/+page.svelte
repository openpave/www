<script lang="ts">
import { onMount, untrack } from 'svelte';
import { createForm } from 'felte';
import * as Accordion from '#lib/components/ui/accordion/index.js';
import LayerTable from '#lib/LayerTable.svelte';
import LoadTable from '#lib/LoadTable.svelte';
import PosTable from '#lib/PosTable.svelte';
import ResultsTable, { fields, type FieldType, type ResultType } from './ResultsTable.svelte';
import { addLoads, debouncePromise } from '#lib/calc.ts';
import OP, { type OpenPave } from '#lib/openpave.js';
import { LayerSchema, LoadSchema, PointSchema, storeControl } from '#lib/stores.ts';
import type { ControlType, LayerType, LoadType, PointType } from '#lib/stores.ts';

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

let layers: LayerType[] | undefined = $state.raw();
let loads: LoadType[] | undefined = $state.raw();
let points: PointType[] | undefined = $state.raw();
let results: ResultType[] = $state.raw([]);
let layersReady = $state(false);
let loadsReady = $state(false);
let pointsReady = $state(false);

let open = $state(['layers', 'loads', 'positions', 'settings']);
$effect(() => {
	// Show the results as soon as there are some, and hide the empty panel otherwise.
	const has = results.length > 0;
	untrack(() => {
		if (has && !open.includes('results')) open = [...open, 'results'];
		else if (!has && open.includes('results')) open = open.filter((v) => v !== 'results');
	});
});

const { form, data } = createForm({
	onSubmit() {},
	initialValues: $storeControl,
});

$effect(() => {
	storeControl.set({ calc: $data.calc, vertical: $data.vertical });
});

function computeResults(
	layers: LayerType[],
	loads: LoadType[],
	points: PointType[],
	ctrl: Partial<ControlType>,
) {
	const results: ResultType[] = [];
	if (!LayerSchema.isValidSync(layers)) return results;
	if (!LoadSchema.isValidSync(loads)) return results;
	if (!PointSchema.isValidSync(points)) return results;
	const LE = new openpave.LEsystem();
	for (const l of layers) {
		LE.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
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
	for (let i = 0; i < points.length; i++) {
		const p = points[i];
		const z = new openpave.point3d(p.x, p.y, p.z);
		const d = p.l == 0 ? LE.result(z) : LE.result(z, p.l - 1);
		let k: keyof ResultType;
		const r = {} as ResultType;
		for (k in fields) {
			switch (k) {
				case 'x':
				case 'y':
				case 'z':
					r[k] = points[i][k];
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

$effect(() => {
	if (openpave && layersReady && loadsReady && pointsReady && layers && loads && points) {
		debounceCompute(layers, loads, points, $storeControl)
			.then((r) => {
				results = r;
			})
			.catch(() => {
				results = [];
			});
	} else results = [];
});
</script>

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
	<Accordion.Root type="multiple" bind:value={open}>
		<Accordion.Item value="layers">
			<Accordion.Trigger>Layers</Accordion.Trigger>
			<Accordion.Content>
				<LayerTable bind:layers={layers} bind:ready={layersReady} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="loads">
			<Accordion.Trigger>Loads</Accordion.Trigger>
			<Accordion.Content>
				<LoadTable bind:loads={loads} bind:ready={loadsReady} />
			</Accordion.Content>
		</Accordion.Item>
		<Accordion.Item value="positions">
			<Accordion.Trigger>Positions</Accordion.Trigger>
			<Accordion.Content>
				<PosTable bind:positions={points} bind:ready={pointsReady} />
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
				<form id="controls" use:form>
					{#each [['exact', 'Exact'], ['default', 'Default'], ['fast', 'Fast'], ['quick', 'Quick'], ['met', 'Boussinesq MET'], ['num', 'Numerical MET']] as [value, label] (value)}
						<div>
							<input
								type="radio"
								id={value}
								name="calc"
								value={value}
								checked={value === 'default'}
							/>
							<label for={value}>{label}</label>
						</div>
					{/each}
					<div>
						<input type="checkbox" id="vertical" name="vertical" value="vertical" />
						<label for="vertical">Vertical Deflection Only</label>
					</div>
				</form>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
</div>
