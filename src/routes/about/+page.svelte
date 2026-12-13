<script lang="ts">
import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>About OpenPave.org</title>
	<meta
		name="description"
		content="The history of OpenPave.org, where its source code is kept, and the license that it is distributed under."
	/>
</svelte:head>

<article class="page prose dark:prose-invert">
	<h2>About OpenPave.org</h2>

	<p>
		OpenPave.org was started in 2006 by Jeremy Lea, then a graduate student at the University of
		California, Davis. Jeremy had been involved in a number of open source projects, including
		<a href="https://www.freebsd.org/">FreeBSD</a> and
		<a href="https://www.mozilla.org/">Mozilla and Firefox</a>, and saw first hand the power of
		open source to create really good quality code. OpenPave.org was conceived as a vehicle to
		distribute the pavement engineering code which he had written, in the hope that the
		community would participate.
	</p>

	<p>
		OpenPave.org code is not intended to compete with commercial offerings. It is the
		calculation "engines", which you can use as they are or build into your own work.
	</p>

	<h3>Source code</h3>

	<p>
		Open source software is built by communities, and the heart of an open source project is its
		source code repository. OpenPave.org uses <a href="https://github.com/openpave">GitHub</a>,
		for the code and for tracking issues.
	</p>

	<ul>
		<li>
			<a href="https://github.com/openpave/src">openpave/src</a> has the calculation code, written
			in C++, and instructions for building it.
		</li>
		<li>
			<a href="https://github.com/openpave/www">openpave/www</a> has this website, including the
			calculators.
		</li>
	</ul>

	<h3>License</h3>

	<p>
		OpenPave.org code is distributed under the
		<a href={resolve('license/')}>Academic Development and Distribution License</a>, which is
		similar to the Mozilla Public License (which is used by the Firefox web browser), with an
		added clause requiring that code used for academic publications be distributed.
	</p>
</article>
