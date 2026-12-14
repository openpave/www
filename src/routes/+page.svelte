<script lang="ts">
import { resolve } from '$app/paths';
import * as Card from '#lib/components/ui/card/index.js';

const tools = [
	{
		href: resolve('let/'),
		title: 'Layer Elastic',
		text: 'Stresses, strains and deflections at any number of points in a layered elastic half space, under any number of circular loads.',
	},
	{
		href: resolve('manual/'),
		title: 'Manual Back-calculation',
		text: 'Adjust the layer moduli by hand and watch how the calculated deflection bowl compares with a measured one.',
	},
	{
		href: resolve('backcalc/'),
		title: 'Back-calculation',
		text: 'Find the layer moduli that best reproduce a measured deflection bowl.',
	},
	{
		href: resolve('dcp/'),
		title: 'DCP Analysis',
		text: 'The balance curve, layer strengths and statistically redefined layers from a dynamic cone penetrometer test, with a report to print.',
	},
	{
		href: resolve('downloads/'),
		title: 'Downloads',
		text: 'The Excel workbook, and the library for Python, MATLAB and other languages.',
	},
];
</script>

<svelte:head>
	<title>OpenPave.org: Open Source Pavement Engineering</title>
	<meta
		name="description"
		content="Open source pavement engineering software: layered elastic, back-calculation and DCP calculators that run in your browser, and the library behind them."
	/>
</svelte:head>

<article class="page prose dark:prose-invert">
	<h2>Welcome to OpenPave.org</h2>

	<p>
		OpenPave.org is the home of open source pavement engineering software. Open source software
		allows you, the user, to access the source code for your software so that you can both see
		how it works and change it to better perform the tasks for which you are using it. This is
		particularly valuable in engineering, where you often need specialized software for
		particular tasks. Ordinarily this would mean having to code your application from scratch,
		hence the proliferation of small programs which are essentially the same. With open source
		you can benefit from building on a tested base, and all for free!
	</p>

	<div class="not-prose my-8 grid gap-4 sm:grid-cols-2">
		{#each tools as { href, title, text } (href)}
			<a href={href} class="group rounded-xl focus-visible:outline-2">
				<Card.Root size="sm" class="h-full transition-shadow group-hover:ring-primary">
					<Card.Header>
						<Card.Title class="font-semibold">{title}</Card.Title>
						<Card.Description class="text-foreground/70">{text}</Card.Description>
					</Card.Header>
				</Card.Root>
			</a>
		{/each}
	</div>

	<p>
		The calculators on this site run entirely in your browser. Nothing you enter leaves your
		computer, and once the site has loaded they keep working without a connection.
	</p>

	<p>
		For you, the developer, open source gives you the ability to implement your ideas without
		building from scratch, and to benefit from the changes of other developers. This is
		particularly valuable for students wishing to explore new algorithms, and for researchers
		looking to calibrate models without the expense of developing from scratch. The code is on
		<a href="https://github.com/openpave">GitHub</a>, and is distributed under the
		<a href={resolve('license/')}>Academic Development and Distribution License</a>.
	</p>
</article>
