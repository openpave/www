<script lang="ts">
import { resolve } from '$app/paths';
import { page } from '$app/state';

// Almost always an address that has no page, which the web server answers with
// the fallback page (see the adapter in vite.config.ts).
const missing = $derived(page.status === 404);
</script>

<svelte:head>
	<title>{missing ? 'Page not found' : 'Error'} - OpenPave.org</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<article class="page prose dark:prose-invert">
	{#if missing}
		<h2>Page not found</h2>

		<p>There is no page at this address. It may have moved when the site was rebuilt.</p>
	{:else}
		<h2>Something went wrong</h2>

		<p>{page.error?.message ?? 'The page could not be shown.'} ({page.status})</p>
	{/if}

	<p>These are the places to start from:</p>

	<ul>
		<li><a href={resolve('/')}>Home</a></li>
		<li><a href={resolve('let/')}>The calculators</a></li>
		<li><a href={resolve('docs/')}>The documentation for the library</a></li>
		<li><a href={resolve('downloads/')}>Downloads</a></li>
	</ul>
</article>
