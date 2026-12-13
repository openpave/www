<script lang="ts">
import { asset, resolve } from '$app/paths';
import { page } from '$app/state';
import { sectionOf, sections, site } from '#lib/nav.ts';
import SiteLinks from '#lib/SiteLinks.svelte';

/*
 * The top of every page on a large screen: the road and the logo, as on the
 * original OpenPave.org, with the site menu in the top right corner. The logo
 * lines up with the edge of the content strip (see `article.page`), a little
 * outside it.
 */
const menu = [
	...site.slice(0, 1),
	{ route: '/let', path: 'let/', label: 'Calculators' },
	{ route: '/docs', path: 'docs/', label: 'Docs' },
	...site.slice(1),
] as const;

// the pages of a section share one entry in the menu: that of its first page
const current = (route: string) =>
	page.route.id === route ||
	sections.some((s) => s.links[0].route === route && sectionOf(page.route.id) === s);
</script>

<div
	class="banner relative z-10 h-[198px] bg-black text-white"
	style:background-image="url('{asset('openpave-topbar.webp')}')"
>
	<div class="strip relative h-full">
		<a href={resolve('/')} class="absolute top-0 left-0 hidden min-[1210px]:block">
			<img src={asset('openpave.svg')} alt="OpenPave.org" width="500" height="198" />
		</a>
	</div>
	<!-- where there is no room for the logo beside the menu, the name alone -->
	<a
		href={resolve('/')}
		class="name absolute top-3 left-4 flex h-10 items-center text-xl font-bold min-[1210px]:hidden"
	>
		OpenPave.org
	</a>
	<div class="menu absolute top-3 right-4 flex h-10 items-center gap-2 rounded-lg px-2">
		<nav aria-label="Site">
			<ul class="flex items-center gap-1">
				{#each menu as { route, path, label } (route)}
					<li>
						<a
							href={resolve(path)}
							aria-current={current(route) ? 'page' : undefined}
							class="block rounded-md px-3 py-1 font-bold"
						>
							{label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<SiteLinks />
	</div>
</div>

<style>
.banner {
	background-repeat: no-repeat;
	/* The photograph is 230px high and the banner is the height of the logo: a
	   third of the difference is cut from the top and the rest from the bottom. */
	background-position: right -11px;
	/* raised above the page, as a Material app bar is */
	box-shadow: var(--elevation-banner);
}
/* the content strip, and what was the margin for the section menu beside it */
.strip {
	width: min(100%, var(--page-strip) + 16rem);
	margin-inline: auto;
}
/* the translucent green of the original site's menu bar, as a tab near the corner */
.menu {
	background: linear-gradient(
		color-mix(in srgb, var(--color-brand-700) 80%, transparent),
		rgb(40 56 40 / 0.8)
	);
}
.name,
nav a {
	/* legible over the lighter parts of the photograph */
	text-shadow: 0 1px 3px rgb(0 0 0 / 0.9);
}
nav a:hover {
	background: rgb(255 255 255 / 0.15);
}
nav a[aria-current='page'] {
	background: rgb(255 255 255 / 0.25);
}
</style>
