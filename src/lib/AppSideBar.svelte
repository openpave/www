<script lang="ts">
import { page } from '$app/state';
import { resolve } from '$app/paths';
import { sectionOf, sections, site } from '#lib/nav.ts';

let {
	class: className = '',
	all = false,
	onnavigate,
}: {
	class?: string;
	/** list every page of the site, rather than only the section that is showing */
	all?: boolean;
	/** a link was followed */
	onnavigate?: () => void;
} = $props();

const groups = $derived.by(() => {
	if (all) return [...sections, { title: 'OpenPave.org', links: site }];
	const section = sectionOf(page.route.id);
	return section ? [section] : [];
});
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
