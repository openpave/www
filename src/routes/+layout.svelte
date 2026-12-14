<script lang="ts">
import type { Snippet } from 'svelte';
import { ModeWatcher } from 'mode-watcher';
import { afterNavigate } from '$app/navigation';
import { resolve } from '$app/paths';
import { page } from '$app/state';
import AppBar from '#lib/AppBar.svelte';
import AppSidebar from '#lib/AppSideBar.svelte';
import Banner from '#lib/Banner.svelte';
import { origin, sectionOf } from '#lib/nav.ts';
import * as Sheet from '#lib/components/ui/sheet/index.js';
import * as Tooltip from '#lib/components/ui/tooltip/index.js';
import '../app.css';

let { children }: { children: Snippet } = $props();

// Every page scrolls as a whole, under a banner on a large screen and a compact bar
// on a small one. The calculators and the documentation also have a sidebar to move
// between their pages.
const app = $derived(sectionOf(page.route.id) !== null);
// the navigation drawer, which replaces the sidebar and the menu on small screens
let drawerOpen = $state(false);
let main: HTMLElement;
let header: HTMLElement;
const year = new Date().getFullYear();

afterNavigate(({ from, to }) => {
	if (!from || !to || from.route.id === to.route.id) return;
	// Start a new page at the top, except when moving within a section with the
	// banner already scrolled away: then it stays out of the way.
	const section = sectionOf(from.route.id);
	const between = section !== null && section === sectionOf(to.route.id);
	main.scrollTop = between ? Math.min(main.scrollTop, header.offsetHeight) : 0;
});
</script>

<svelte:head>
	<!-- The one address of each page, whichever way it was reached (with "www", say,
	     or as index.html). A page that could not be shown has none. -->
	{#if !page.error}
		<link rel="canonical" href="{origin}{page.url.pathname}" />
	{/if}
</svelte:head>

<ModeWatcher />

<Sheet.Root bind:open={drawerOpen}>
	<Sheet.Content side="left" class="w-64 pt-12">
		<Sheet.Header class="sr-only">
			<Sheet.Title>Navigation</Sheet.Title>
			<Sheet.Description>The OpenPave.org calculators</Sheet.Description>
		</Sheet.Header>
		<AppSidebar class="mx-2" all onnavigate={() => (drawerOpen = false)} />
	</Sheet.Content>
</Sheet.Root>

<Tooltip.Provider delayDuration={200}>
	<main bind:this={main} id="app" class="flex h-screen min-h-screen flex-col overflow-auto">
		<header bind:this={header} class="flex-none">
			<div class="desk:hidden"><AppBar onmenu={() => (drawerOpen = true)} /></div>
			<div class="hidden desk:block"><Banner /></div>
		</header>
		<div class="flex flex-1 flex-row justify-center">
			{#if app}
				<aside class="sticky top-0 hidden flex-none self-start desk:block">
					<AppSidebar class="mx-4 my-8 w-[160px]" />
				</aside>
			{/if}
			<div
				class="min-w-0 overflow-x-hidden px-4 py-4 desk:py-8 {app
					? 'flex-[0_1_62rem]'
					: 'flex-1'}"
			>
				{@render children()}
			</div>
			{#if app}
				<!-- balances the sidebar, so that the calculator is in the middle of the window -->
				<div class="hidden w-[192px] shrink xl:block"></div>
			{/if}
		</div>
		<footer id="page-footer" class="mb-4 h-8 flex-none border-t px-4">
			<div class="mx-4 flex justify-between py-4 text-xs opacity-50">
				<span>&copy; 2006&ndash;{year} OpenPave.org</span>
				<a href={resolve('license/')}>ADDL License</a>
			</div>
		</footer>
	</main>
</Tooltip.Provider>

<style>
#page-footer {
	box-shadow: var(--elevation-footer);
}
</style>
