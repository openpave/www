<script lang="ts">
import { asset, resolve } from '$app/paths';
</script>

<svelte:head>
	<title>OpenPave.org Downloads</title>
</svelte:head>

<article class="page prose dark:prose-invert">
	<h2>Downloads</h2>

	<h3>Excel spreadsheet</h3>

	<p>
		The layered elastic calculation as an Excel spreadsheet: an n-layer, n-load, n-point
		multi-layer elastic half space calculation, with the same choice of methods as the
		<a href={resolve('let/')}>online calculator</a>. The calculation is a worksheet function, so
		you can use it in spreadsheets of your own.
	</p>

	<p>
		<a href={asset('downloads/openpave-20171128.zip')} download>openpave-20171128.zip</a>
		(243 kB, 28 November 2017)
	</p>

	<p>
		The download has the spreadsheet (<code>openpave.xlsm</code>) and the libraries that it
		calls, for 32-bit and 64-bit Excel on Windows and for Excel on macOS. Keep them together in
		one folder, and allow macros when you open the spreadsheet.
	</p>

	<h3>Source code</h3>

	<p>
		Everything else is built from source. The calculation code, and the instructions for
		building it, are at
		<a href="https://github.com/openpave/src">github.com/openpave/src</a>.
	</p>
</article>
