<script lang="ts">
import { asset, resolve } from '$app/paths';

const release = 'https://github.com/openpave/src/releases/tag/v1.5';
const file = (name: string) => `https://github.com/openpave/src/releases/download/v1.5/${name}`;

// the files of the release: what each is for, its name and its size
const files = [
	{
		what: 'Excel workbook, with the libraries for 32 bit and 64 bit Excel on Windows',
		name: 'openpave-1.5-excel.zip',
		size: '511 kB',
		doc: 'docs/excel/',
	},
	{
		what: 'Python wheel for Windows (64 bit)',
		name: 'openpave-1.5-cp39-abi3-win_amd64.whl',
		size: '125 kB',
		doc: 'docs/python/',
	},
	{
		what: 'Python wheel for Linux (x86-64)',
		name: 'openpave-1.5-cp39-abi3-manylinux_2_24_x86_64.manylinux_2_28_x86_64.whl',
		size: '213 kB',
		doc: 'docs/python/',
	},
	{
		what: 'Python wheel for macOS (Apple silicon)',
		name: 'openpave-1.5-cp39-abi3-macosx_11_0_arm64.whl',
		size: '148 kB',
		doc: 'docs/python/',
	},
	{
		what: 'MATLAB MEX file for Windows (64 bit)',
		name: 'openpave-1.5-matlab-windows-x64.zip',
		size: '120 kB',
		doc: 'docs/matlab/',
	},
	{
		what: 'WebAssembly module',
		name: 'openpave-1.5-wasm.zip',
		size: '138 kB',
		doc: 'docs/wasm/',
	},
	{
		what: 'Libraries for Windows (64 bit)',
		name: 'openpave-1.5-windows-x64.zip',
		size: '774 kB',
		doc: 'docs/c/',
	},
	{
		what: 'Libraries for Windows (32 bit)',
		name: 'openpave-1.5-windows-x86.zip',
		size: '189 kB',
		doc: 'docs/c/',
	},
	{
		what: 'Libraries for Linux (x86-64)',
		name: 'openpave-1.5-linux-x64.zip',
		size: '578 kB',
		doc: 'docs/c/',
	},
	{
		what: 'Libraries for macOS (Apple silicon)',
		name: 'openpave-1.5-macos-arm64.zip',
		size: '447 kB',
		doc: 'docs/c/',
	},
] as const;
</script>

<svelte:head>
	<title>OpenPave.org Downloads</title>
	<meta
		name="description"
		content="Download OpenPave 1.5: the Excel workbook, Python wheels, MATLAB MEX file, WebAssembly module and libraries, and how to cite them."
	/>
</svelte:head>

<article class="page prose dark:prose-invert">
	<h2>Downloads</h2>

	<h3>Version 1.5</h3>

	<p>
		<a href={release}>OpenPave 1.5</a> was released on 14 December 2026. The files are on
		GitHub, built and tested there from the source. Each has the same calculations as the
		<a href={resolve('let/')}>calculators on this site</a>, which run the WebAssembly module
		from this release.
	</p>

	<table>
		<thead>
			<tr>
				<th>For</th>
				<th>File</th>
				<th>Size</th>
			</tr>
		</thead>
		<tbody>
			{#each files as { what, name, size, doc } (name)}
				<tr>
					<td>{what} (<a href={resolve(doc)}>how to use it</a>)</td>
					<td class="break-all">
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- an address on GitHub -->
						<a href={file(name)}>{name}</a>
					</td>
					<td class="whitespace-nowrap">{size}</td>
				</tr>
			{/each}
		</tbody>
	</table>

	<p>
		The <a href={resolve('docs/')}>documentation</a> says which of these to start from.
	</p>

	<h3>Citing it</h3>

	<p>
		The software is archived on Zenodo, which gives it two DOIs to cite in a paper or a report:
	</p>

	<ul>
		<li>
			<a href="https://doi.org/10.5281/zenodo.25176113">10.5281/zenodo.25176113</a> is version 1.5
			exactly. Use it when the results depend on the version, so that they can be reproduced.
		</li>
		<li>
			<a href="https://doi.org/10.5281/zenodo.24954918">10.5281/zenodo.24954918</a> is OpenPave
			as a whole, and always leads to the latest version.
		</li>
	</ul>

	<p>
		The details for the citation are in <a
			href="https://github.com/openpave/src/blob/master/CITATION.cff"
		>
			<code>CITATION.cff</code>
		</a> in the source.
	</p>

	<h3>Source code</h3>

	<p>
		The calculation code, and the instructions for building it, are at
		<a href="https://github.com/openpave/src">github.com/openpave/src</a>.
	</p>

	<h3>Older versions</h3>

	<p>
		<a href={asset('downloads/openpave-20171128.zip')} download>openpave-20171128.zip</a>
		(243 kB, 28 November 2017) is the earlier Excel spreadsheet, with the layered elastic calculation
		only. It has libraries for 32-bit and 64-bit Excel on Windows and for Excel on macOS.
	</p>
</article>
