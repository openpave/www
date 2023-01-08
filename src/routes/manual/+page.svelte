<script lang="ts">
import { onMount } from 'svelte';
import type { Readable } from 'svelte/store';
import { AccordionGroup, AccordionItem } from '@brainandbones/skeleton';
import type * as yup from 'yup';
import LayerTable from '$lib/LayerTable.svelte';
import LoadTable from '$lib/LoadTable.svelte';
import ResultsTable from './ResultsTable.svelte';
import { storeControl } from '$lib/stores';
import { LayerSchema, LoadSchema, storeBowl, BowlSchema } from '$lib/stores';
import type { LayerType, LoadType, BowlType } from '$lib/stores';

import OP from '$lib/openpave.js';
let openpave: any = null;
onMount(async () => {
	openpave = await OP();
});

let layers: LayerType[];
let loads: LoadType[];
let layersReady: Readable<boolean>;
let loadsReady: Readable<boolean>;
let resultsReady: Readable<boolean>;

type ResultType = {
	dzz: number;
};

type FixedT = {
	layers: LayerType[];
	bowl: yup.InferType<typeof BowlSchema>;
};
let fixed: FixedT[] = [];

function computeResults(
	layers: LayerType[],
	loads: LoadType[],
	points: BowlType[],
	ctrl: typeof $storeControl,
) {
	let results: ResultType[] = [];
	if (!LayerSchema.isValidSync(layers)) return results;
	if (!LoadSchema.isValidSync(loads)) return results;
	let LE = new openpave.LEsystem();
	for (let l of layers) {
		LE.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
	for (let l of loads) {
		let p = new openpave.point2d(l.x, l.y);
		switch (l.c) {
			default:
			case 'l':
				LE.addload(p, 0.0, l.p, l.a);
				break;
			case 'p':
				LE.addload(p, 1e6 * l.l, 0.0, l.a);
				break;
			case 'a':
				LE.addload(p, 1e6 * l.l, l.p, 0.0);
				break;
		}
		p.delete();
	}
	for (let i = 0; i < points.length; i++) {
		let p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		LE.addpoint(p);
		p.delete();
	}
	let rv: boolean = true;
	rv = !LE.calculate(openpave.LEsystem.resulttype.disp);
	if (rv) throw 'calculate() failed!';
	for (let i = 0; i < points.length; i++) {
		let p = new openpave.point3d(points[i].pos, 0.0, 0.0);
		const d = LE.result(p);
		results.push({
			dzz: d.result(openpave.pavedata.type.deflct, openpave.pavedata.direction.zz),
		});
		p.delete();
	}
	LE.delete();
	return Promise.resolve(results);
}

function debouncePromise<T extends (...args: any[]) => any>(fn: T, wait: number) {
	let cancel = () => {};
	type ReturnT = Awaited<ReturnType<T>>;
	const ret = (...args: Parameters<T>): Promise<ReturnT> => {
		cancel();
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => {
				try {
					let ret = fn(...args);
					resolve(ret);
				} catch (err) {
					reject(err);
				}
			}, wait);
			cancel = () => {
				clearTimeout(timer);
			};
		});
	};
	return ret;
}
let debounceCompute = debouncePromise(computeResults, 500);

let setBowlFields: any;
function updateBowl(r: any) {
	let rms = 0.0;
	for (let i = 0; i < $storeBowl.points.length; i++) {
		rms += Math.pow($storeBowl.points[i].obs - r[i].dzz, 2);
		if ($storeBowl.points[i].cal !== r[i].dzz) {
			setTimeout(() => {
				setBowlFields(`points[${i}].cal`, r[i].dzz.toFixed(4));
			}, 0);
			setTimeout(() => {
				setBowlFields(`points[${i}].err`, ($storeBowl.points[i].obs - r[i].dzz).toFixed(4));
			}, 0);
		}
	}
	rms = Math.sqrt(rms);
	if ($storeBowl.rms !== rms.toFixed(4))
		setTimeout(() => {
			setBowlFields(`rms`, rms.toFixed(4));
		}, 0);
}
function resetBowl() {
	for (let i = 0; i < $storeBowl.points.length; i++) {
		if ($storeBowl.points[i].cal !== '')
			setTimeout(() => {
				setBowlFields(`points[${i}].cal`, '');
			}, 0);
		if ($storeBowl.points[i].err !== '')
			setTimeout(() => {
				setBowlFields(`points[${i}].err`, '');
			}, 0);
	}
	if ($storeBowl.rms !== '')
		setTimeout(() => {
			setBowlFields(`rms`, '');
		}, 0);
}

function fixate() {
	fixed.push({ layers: layers, bowl: $storeBowl });
	fixed = fixed; // trigger update
}

$: {
	if (openpave && openpave.ready && layersReady && loadsReady) {
		debounceCompute(layers, loads, $storeBowl.points, $storeControl)
			.then((r) => {
				updateBowl(r);
			})
			.catch(() => {
				resetBowl();
			});
	} else resetBowl();
}
</script>

<div id="app-layerelastic" class="max-w-[120ch] text-sm">
	<AccordionGroup collapse={false}>
		<AccordionItem open={true}>
			<svelte:fragment slot="summary">Loads</svelte:fragment>
			<svelte:fragment slot="content"
				><LoadTable bind:loads={loads} bind:ready={loadsReady} /></svelte:fragment>
		</AccordionItem>
		{#each fixed ?? [] as f, index}
			<AccordionItem open={true}>
				<svelte:fragment slot="summary">Snapshot {index+1}</svelte:fragment>
				<svelte:fragment slot="content"
					><LayerTable bind:layers={f.layers} fixed={true} /><ResultsTable
						bind:bowl={f.bowl}
						fixed={true} /></svelte:fragment>
			</AccordionItem>
		{/each}
		<AccordionItem open={true}>
			<svelte:fragment slot="summary">Results</svelte:fragment>
			<svelte:fragment slot="content"
				><LayerTable bind:layers={layers} bind:ready={layersReady} /><ResultsTable
					bind:setFields={setBowlFields}
					on:fixate={fixate}
					bind:ready={resultsReady} /></svelte:fragment>
		</AccordionItem>
	</AccordionGroup>
</div>

<style>
</style>
