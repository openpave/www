<script lang="ts">
import license from '../../../LICENSE?raw';
</script>

<svelte:head>
	<title>The OpenPave.org License</title>
	<meta
		name="description"
		content="The Academic Development and Distribution License, under which OpenPave.org code is distributed."
	/>
</svelte:head>

<article class="page prose dark:prose-invert">
	<h2>The License</h2>

	<p>
		OpenPave.org code is distributed under the Academic Development and Distribution License. It
		is similar to the Mozilla Public License, with an added clause requiring that code used for
		academic publications be distributed.
	</p>

	<pre class="not-prose font-mono text-xs leading-relaxed whitespace-pre-wrap">{license}</pre>
</article>
