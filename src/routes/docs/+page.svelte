<script lang="ts">
import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>OpenPave.org Documentation</title>
	<meta
		name="description"
		content="How to use the OpenPave pavement engineering library from Python, MATLAB, Excel, C#, Java, Node.js, WebAssembly and C."
	/>
</svelte:head>

<article class="prose max-w-[48rem] dark:prose-invert">
	<h2>Documentation</h2>

	<p>
		The OpenPave.org calculations are one C++ library, which you can call from the language that
		you already work in. Every binding runs the same code, so they all give the same answers as
		the <a href={resolve('let/')}>calculators on this site</a>.
	</p>

	<h3>What it calculates</h3>

	<ul>
		<li>
			<strong>Layered elastic analysis</strong>: the stresses, strains and deflections at any
			number of points in a layered elastic half space, under any number of circular loads.
		</li>
		<li>
			<strong>Back-calculation</strong>: the layer moduli which best reproduce a deflection
			bowl measured on the surface.
		</li>
		<li>
			<strong>Heat transfer</strong>: the temperatures in the layers, stepped through time
			from the temperatures at the top and the bottom.
		</li>
	</ul>

	<h3>Where to start</h3>

	<table>
		<thead>
			<tr>
				<th>From</th>
				<th>What you get</th>
				<th>What it needs</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td><a href={resolve('docs/python/')}>Python</a></td>
				<td>Classes, and under them every function of the C API</td>
				<td>Python 3.9 or later. Building from source also needs a C++20 compiler</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/matlab/')}>MATLAB and Octave</a></td>
				<td>The functions of the C API, as methods of one class</td>
				<td>
					MATLAB or Octave. Anywhere but MATLAB on 64 bit Windows, the MEX file is built
					from source, with a C++20 compiler
				</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/excel/')}>Excel</a></td>
				<td>A workbook with layered elastic and back-calculation sheets</td>
				<td>Excel on Windows, with macros enabled</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/csharp/')}>C#</a></td>
				<td>Classes modelled on the C++ ones</td>
				<td>.NET Framework 4.5 or .NET Standard 2.0, and a shared library</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/java/')}>Java</a></td>
				<td>Classes modelled on the C++ ones</td>
				<td>Java 8, and a shared library</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/node/')}>Node.js</a></td>
				<td>The functions of the C API, as an addon</td>
				<td>Node.js, to build the addon with the rest of the source</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/wasm/')}>WebAssembly</a></td>
				<td>The C++ classes, for a web page or Node.js</td>
				<td>A web browser or Node.js. Building from source also needs Emscripten</td>
			</tr>
			<tr>
				<td><a href={resolve('docs/c/')}>C API</a></td>
				<td>A shared library with plain C functions, for any other language</td>
				<td>Anything that can call a C function</td>
			</tr>
		</tbody>
	</table>

	<h3>What they share</h3>

	<p>The same model is behind every binding, so these hold whichever one you use.</p>

	<ul>
		<li>
			<strong>Layers</strong> are listed from the top. Each has a thickness, an elastic modulus,
			a Poisson's ratio and a friction with the layer below, from 0 (free to slip) to 1 (fully bonded).
			A thickness of zero on the last layer makes it semi-infinite.
		</li>
		<li>
			<strong>Loads</strong> are circles on the surface. Give any two of the force, the pressure
			and the radius, and zero for the third, which is worked out.
		</li>
		<li>
			<strong>Points</strong> are where the results are wanted: X and Y on the surface, and Z as
			the depth below it. The layer that a point is in is worked out from its depth, unless you
			give it one.
		</li>
		<li>
			<strong>Units</strong> only have to be consistent. With lengths in mm and moduli and pressures
			in MPa, forces are in N. The Excel workbook is the exception: it has fixed units, which are
			given on its page.
		</li>
		<li>
			<strong>Signs</strong>: compression is negative, and shear strains are engineering
			strains.
		</li>
	</ul>

	<h3>The 27 results</h3>

	<p>
		A layered elastic calculation gives 27 values at each point. The bindings with classes name
		them; the C API returns them in this order.
	</p>

	<table>
		<thead>
			<tr>
				<th>Position</th>
				<th>Names</th>
				<th>What they are</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>1 to 6</td>
				<td><code>sxx syy szz sxy sxz syz</code></td>
				<td>Stresses</td>
			</tr>
			<tr>
				<td>7 to 12</td>
				<td><code>sp1 sp2 sp3 ss1 ss2 ss3</code></td>
				<td>Principal stresses and principal shear stresses</td>
			</tr>
			<tr>
				<td>13 to 15</td>
				<td><code>dxx dyy dzz</code></td>
				<td>Deflections</td>
			</tr>
			<tr>
				<td>16 to 21</td>
				<td><code>exx eyy ezz exy exz eyz</code></td>
				<td>Strains</td>
			</tr>
			<tr>
				<td>22 to 27</td>
				<td><code>ep1 ep2 ep3 es1 es2 es3</code></td>
				<td>Principal strains and principal shear strains</td>
			</tr>
		</tbody>
	</table>

	<h3>Methods</h3>

	<p>
		The layered elastic calculation has several methods, which trade accuracy for speed. The
		default suits almost everything. The others are a faster and a quick approximation, a slower
		and more exact method, the method of equivalent thicknesses (Odemark), and a numerical
		version of it. Each binding's page says how to choose one.
	</p>

	<h3>Getting the code</h3>

	<p>
		The <a href={resolve('downloads/')}>downloads page</a> has built files from version 1.4: the Excel
		workbook, Python wheels, the MATLAB MEX file for Windows, the WebAssembly module, and the libraries
		for Windows, Linux and macOS. For anything else, build from the source.
	</p>

	<p>
		The source for the library and all of the bindings is at
		<a href="https://github.com/openpave/src">github.com/openpave/src</a>. It builds with
		<a href="https://mesonbuild.com">Meson</a> and any C++20 compiler, on Windows, Linux and macOS:
	</p>

	<pre><code
			>meson setup op-opt --buildtype=release
meson compile -C op-opt
meson test -C op-opt</code
		></pre>

	<p>
		On Windows add <code>--vsenv</code> to the <code>meson setup</code> command, so that Visual C++
		is found without a developer command prompt. Meson builds each binding for which it finds the
		tools, and leaves it in the directory of that name in the build directory.
	</p>

	<p>
		The code is distributed under the
		<a href={resolve('license/')}>Academic Development and Distribution License</a>.
	</p>
</article>
