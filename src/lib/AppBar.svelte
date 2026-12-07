<script lang="ts">
import MenuIcon from '@lucide/svelte/icons/menu';
import { asset, resolve } from '$app/paths';
import { Button } from '#lib/components/ui/button/index.js';
import SiteLinks from '#lib/SiteLinks.svelte';

/*
 * The compact bar across the top of every page on a small screen.
 */
let {
	onmenu,
}: {
	/** the navigation menu button was pressed */
	onmenu: () => void;
} = $props();
</script>

<div class="flex h-16 items-center gap-2 border-b px-4 shadow-(--elevation-bar)">
	<Button variant="ghost" size="icon" aria-label="Menu" onclick={onmenu}>
		<MenuIcon class="size-6" />
	</Button>
	<h1>
		<a href={resolve('/')} class="flex items-center gap-2 font-bold">
			<img src={asset('openpave-icon.svg')} alt="" width="40" height="40" />
			OpenPave.org
		</a>
	</h1>
	<SiteLinks class="ml-auto" />
</div>
