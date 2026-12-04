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
const links = [
	{ route: '/', href: resolve('/'), label: 'Home' },
	{ route: '/let', href: resolve('let/'), label: 'Layer Elastic' },
	{ route: '/manual', href: resolve('manual/'), label: 'Manual<br>Back-calculation' },
	{ route: '/backcalc', href: resolve('backcalc/'), label: 'Back-calculation' },
];
</script>

<nav class="flex flex-col gap-1 {className}">
	{#each links as { route, href, label } (route)}
		<a
			href={href}
			aria-current={page.route.id === route ? 'page' : undefined}
			class="rounded-md px-4 py-3 font-cond text-base hover:bg-accent aria-[current=page]:bg-accent/60 lg:font-sans"
			onclick={onnavigate}
		>
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- labels are constants -->
			{@html label}
		</a>
	{/each}
</nav>
