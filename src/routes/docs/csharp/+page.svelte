<script lang="ts">
import Code from '#lib/Code.svelte';

const example = `
using OpenPave;

using (LESystem s = new LESystem()) {
    // Three layers (the last is semi-infinite): thickness, modulus
    // and Poisson's ratio.
    s.AddLayer(100, 3000, 0.35);
    s.AddLayer(200, 300, 0.35);
    s.AddLayer(0, 100, 0.35);
    // A 40 kN load at 0.7 MPa, and a point under its centre.
    s.AddLoad(new Point2D(0, 0), 40e3, 0.7);
    Point3D p = new Point3D(0, 0, 100);
    s.AddPoint(p);
    if (!s.Calculate())
        throw new Exception(Library.Message);
    PaveData d = s.Result(p);
    Console.WriteLine("szz = {0} MPa, dz = {1} mm",
        d.Stress(Direction.ZZ), d.Deflection(Direction.ZZ));
    // Change a layer and calculate again.
    s.Layers[0].Modulus = 5000;
    s.Calculate();
    foreach (PaveData r in s.Results)
        Console.WriteLine("ezz = {0}", r.Strain(Direction.ZZ));
}
`;
</script>

<svelte:head>
	<title>OpenPave.org for C#</title>
	<meta
		name="description"
		content="Layered elastic calculation and back-calculation of pavements from C# and .NET, using the OpenPave library."
	/>
</svelte:head>

<article class="prose max-w-[48rem] dark:prose-invert">
	<h2>C#</h2>

	<p>
		The <code>OpenPave</code> namespace has classes modelled on the C++ ones, but named and
		shaped in the way that is usual for C#: <code>LESystem</code>, <code>LEBackcalc</code>,
		<code>LELayer</code>, <code>PaveLoad</code>, <code>PavePoint</code>, <code>PaveData</code>,
		<code>Point2D</code>, <code>Point3D</code>, <code>DeflData</code> and
		<code>FemThermal</code>.
	</p>

	<h3>Building</h3>

	<p>There are two parts:</p>

	<ul>
		<li>
			<code>OpenPave.cs</code> is all of the C#. Add it to your own project, or let Meson
			compile it into <code>OpenPave.dll</code>. It needs nothing newer than .NET Framework
			4.5 or .NET Standard 2.0.
		</li>
		<li>
			<code>openpave_csharp</code> is a shared library of the C++ code (<code>
				openpave_csharp.dll
			</code>, or <code>libopenpave_csharp.so</code>), which the classes load when they are
			first used. It has to be beside your program, or somewhere else that the system looks
			for shared libraries, and it has to match the program: a 64 bit program needs the 64 bit
			library.
		</li>
	</ul>

	<p>
		The normal Meson build makes the shared library in the <code>csharp</code> directory of the
		build directory. If Meson finds a C# compiler it compiles the classes as well, and
		<code>meson test</code> runs the tests against them. With <code>--vsenv</code> it finds the compiler
		that comes with Visual Studio.
	</p>

	<h3>Using it</h3>

	<Code code={example} />

	<p>
		<code>LEBackcalc</code> is an <code>LESystem</code> which also takes measured deflections (<code>
			AddDeflection
		</code>). <code>Backcalculate()</code> then changes the moduli of its layers to match them,
		and <code>Deflections</code> has what was measured and what was calculated.
		<code>FemThermal</code>
		steps the temperatures in the layers through time.
		<a href="https://github.com/openpave/src/blob/master/csharp/test.cs">
			<code>test.cs</code>
		</a>
		has an example of each.
	</p>

	<h3>Things to know</h3>

	<ul>
		<li>
			<code>LESystem</code>, <code>LEBackcalc</code> and <code>FemThermal</code> hold C++
			objects, so they must be disposed of, with <code>using</code> or by calling
			<code>Dispose</code>.
		</li>
		<li>
			<code>Layers</code>, <code>Loads</code>, <code>Results</code> and
			<code>Deflections</code>
			are read-only lists, which always show what is in the system now. To change them use
			<code>AddLayer</code>, <code>RemoveLayer</code>, and so on. <code>GetLoads</code> and
			<code>GetResults</code> are the same lists for a load group other than the default one.
		</li>
		<li>
			Everything is numbered from zero. Where a layer number is optional, -1 means the layer
			at that depth (for a point) or the bottom (for a new layer).
		</li>
		<li>
			An <code>LELayer</code> is the layer with that number in the system: setting its
			<code>Modulus</code> changes the system, and it is a different layer once layers have been
			added or removed above it. Loads, results and deflections are copies, which do not change
			when the system does.
		</li>
		<li>
			Errors are thrown: <code>ArgumentOutOfRangeException</code> for a number which is out of
			range, <code>ArgumentException</code> for other bad arguments, and
			<code>OpenPaveException</code> for anything else. A calculation which just returns false
			leaves its reason in <code>Library.Message</code>.
		</li>
		<li>An object must not be used from two threads at once, but different objects can be.</li>
	</ul>
</article>
