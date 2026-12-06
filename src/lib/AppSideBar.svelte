<script lang="ts">
import { page } from '$app/state';
import { resolve } from '$app/paths';

let {
	class: className = '',
	onnavigate,
}: {
	class?: string;
	/** a link was followed */
	onnavigate?: () => void;
} = $props();

// The links have a trailing slash, as each page is served from its own directory.
const groups = [
	{
		title: 'Calculators',
		links: [
			{ route: '/let', path: 'let/', label: 'Layer Elastic' },
			{ route: '/manual', path: 'manual/', label: 'Manual<br>Back-calculation' },
			{ route: '/backcalc', path: 'backcalc/', label: 'Back-calculation' },
		],
	},
	{
		title: 'OpenPave.org',
		links: [
			{ route: '/', path: '/', label: 'Home' },
			{ route: '/downloads', path: 'downloads/', label: 'Downloads' },
			{ route: '/about', path: 'about/', label: 'About' },
			{ route: '/license', path: 'license/', label: 'License' },
		],
	},
] as const;
</script>

<nav class="flex flex-col gap-6 {className}">
	{#each groups as { title, links } (title)}
		<div class="flex flex-col gap-1">
			<h2
				class="px-4 pb-1 text-xs font-semibold tracking-wide text-muted-foreground uppercase"
			>
				{title}
			</h2>
			{#each links as { route, path, label } (route)}
				<a
					href={resolve(path)}
					aria-current={page.route.id === route ? 'page' : undefined}
					class="rounded-md px-4 py-2 font-cond text-base hover:bg-accent aria-[current=page]:bg-accent/60 lg:font-sans"
					onclick={onnavigate}
				>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
					{@html label}
				</a>
			{/each}
		</div>
	{/each}
</nav>
