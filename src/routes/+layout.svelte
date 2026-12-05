<script lang="ts">
import type { Snippet } from 'svelte';
import { ModeWatcher } from 'mode-watcher';
import { afterNavigate } from '$app/navigation';
import AppBar from '#lib/AppBar.svelte';
import AppSidebar from '#lib/AppSideBar.svelte';
import * as Sheet from '#lib/components/ui/sheet/index.js';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import '../app.css';

let { children }: { children: Snippet } = $props();

// the navigation drawer, which replaces the sidebar on small screens
let drawerOpen = $state(false);
let content: HTMLElement;

afterNavigate(({ from, to }) => {
	if (from && to && from.route.id !== to.route.id) content.scrollTop = 0;
});
</script>

<ModeWatcher />

<Sheet.Root bind:open={drawerOpen}>
	<Sheet.Content side="left" class="w-64 pt-12">
		<Sheet.Header class="sr-only">
			<Sheet.Title>Navigation</Sheet.Title>
			<Sheet.Description>The OpenPave.org calculators</Sheet.Description>
		</Sheet.Header>
		<AppSidebar class="mx-2" onnavigate={() => (drawerOpen = false)} />
	</Sheet.Content>
</Sheet.Root>

<Tooltip.Provider delayDuration={200}>
	<main id="app" class="flex h-screen min-h-screen flex-col overflow-auto md:overflow-hidden">
		<header><AppBar onmenu={() => (drawerOpen = true)} /></header>
		<div class="flex flex-1 flex-row md:overflow-y-hidden">
			<aside class="flex-none overflow-x-hidden overflow-y-auto">
				<AppSidebar class="m-4 mb-20 hidden w-[160px] md:flex" />
			</aside>
			<div
				bind:this={content}
				class="min-w-min flex-1 justify-center overflow-x-hidden px-[10%] py-4 md:overflow-y-scroll"
			>
				{@render children()}
			</div>
		</div>
		<footer id="page-footer" class="mb-4 h-8 border-t px-4">
			<div class="mx-4 flex justify-between py-4 text-xs opacity-50">
				<a href="https://www.openpave.org/" target="_blank" rel="noreferrer">
					&copy; 2022 Openpave.org
				</a>
				<a
					href="https://github.com/openpave/src/blob/master/LICENSE"
					target="_blank"
					rel="noreferrer"
				>
					ADDL License
				</a>
			</div>
		</footer>
	</main>
</Tooltip.Provider>

<style>
#page-footer {
	box-shadow: 0px -10px 10px -10px rgb(0 0 0 / 0.1);
}
</style>
