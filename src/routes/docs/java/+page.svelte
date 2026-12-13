<script lang="ts">
import Code from '#lib/Code.svelte';

const example = `
import org.openpave.*;

public class Example {
    public static void main(String[] args) {
        try (LESystem s = new LESystem()) {
            // Three layers (the last is semi-infinite): thickness,
            // modulus and Poisson's ratio.
            s.addLayer(100, 3000, 0.35);
            s.addLayer(200, 300, 0.35);
            s.addLayer(0, 100, 0.35);
            // A 40 kN load at 0.7 MPa, and a point under its centre.
            s.addLoad(new Point2D(0, 0), 40e3, 0.7);
            Point3D p = new Point3D(0, 0, 100);
            s.addPoint(p);
            if (!s.calculate())
                throw new RuntimeException(OpenPave.message());
            PaveData d = s.getResult(p);
            System.out.printf("szz = %g MPa, dz = %g mm%n",
                d.getStress(Direction.ZZ), d.getDeflection(Direction.ZZ));
            // Change a layer and calculate again.
            s.getLayers().get(0).setModulus(5000);
            s.calculate();
            for (PaveData r : s.getResults())
                System.out.printf("ezz = %g%n", r.getStrain(Direction.ZZ));
        }
    }
}
`;

const run = `
javac -cp openpave.jar Example.java
java -cp openpave.jar:. -Djava.library.path=. Example
`;

const runWindows = `
javac -cp openpave.jar Example.java
java -cp "openpave.jar;." "-Djava.library.path=." Example
`;
</script>

<svelte:head>
	<title>OpenPave.org for Java</title>
	<meta
		name="description"
		content="Layered elastic calculation and back-calculation of pavements from Java, using the OpenPave library."
	/>
</svelte:head>

<article class="prose max-w-[48rem] dark:prose-invert">
	<h2>Java</h2>

	<p>
		The <code>org.openpave</code> package has classes modelled on the C++ ones, but named and
		shaped in the way that is usual for Java: <code>LESystem</code>, <code>LEBackcalc</code>,
		<code>LELayer</code>, <code>PaveLoad</code>, <code>PavePoint</code>, <code>PaveData</code>,
		<code>Point2D</code>, <code>Point3D</code>, <code>DeflData</code> and
		<code>FemThermal</code>.
	</p>

	<h3>Building</h3>

	<p>There are two parts:</p>

	<ul>
		<li><code>openpave.jar</code> has the classes. They need Java 8 or later.</li>
		<li>
			<code>openpave_java</code> is a shared library of the C++ code (<code>
				openpave_java.dll
			</code>, or <code>libopenpave_java.so</code>), which the classes load through the Java
			Native Interface when they are first used. It has to be in a directory on
			<code>java.library.path</code>, and it has to match the Java virtual machine: a 64 bit
			Java needs the 64 bit library.
		</li>
	</ul>

	<p>
		The normal Meson build makes both in the <code>java</code> directory of the build directory,
		if it finds a Java Development Kit, and <code>meson test</code> runs the tests against them.
		Meson finds the kit from <code>javac</code> on the path, so set <code>PATH</code> (and
		<code>JAVA_HOME</code>, if <code>javac</code> is only a link) before
		<code>meson setup</code>.
	</p>

	<h3>Using it</h3>

	<Code code={example} />

	<p>
		Save that as <code>Example.java</code>, beside <code>openpave.jar</code> and the shared library.
		Compile it, and run it with the jar on the class path and the shared library on the library path:
	</p>

	<Code code={run} />

	<p>On Windows the class path is separated with a semicolon, which has to be quoted:</p>

	<Code code={runWindows} />

	<p>
		<code>LEBackcalc</code> is an <code>LESystem</code> which also takes measured deflections (<code>
			addDeflection
		</code>). <code>backcalculate()</code> then changes the moduli of its layers to match them,
		and <code>getDeflections()</code> has what was measured and what was calculated.
		<code>FemThermal</code>
		steps the temperatures in the layers through time.
		<a href="https://github.com/openpave/src/blob/master/java/Test.java">
			<code>Test.java</code>
		</a> has an example of each.
	</p>

	<h3>Things to know</h3>

	<ul>
		<li>
			<code>LESystem</code>, <code>LEBackcalc</code> and <code>FemThermal</code> hold C++
			objects, so they must be closed, with try-with-resources or by calling
			<code>close</code>. One which is just forgotten is never freed. Using one after it has
			been closed throws
			<code>IllegalStateException</code>.
		</li>
		<li>
			<code>getLayers()</code>, <code>getLoads()</code>, <code>getResults()</code> and
			<code>getDeflections()</code> give lists which cannot be changed, and which always show
			what is in the system now. To change them use <code>addLayer</code>,
			<code>removeLayer</code>, and so on. <code>getLoads(group)</code> and
			<code>getResults(group)</code> are the same lists for a load group other than the default
			one.
		</li>
		<li>
			Everything is numbered from zero. A <code>PavePoint</code> has a layer, and a plain
			<code>Point3D</code> is in whichever layer is at its depth.
		</li>
		<li>
			An <code>LELayer</code> is the layer with that number in the system:
			<code>setModulus</code> changes the system, and it is a different layer once layers have been
			added or removed above it. Points, loads, results and deflections are values which cannot
			be changed, and do not change when the system does.
		</li>
		<li>
			Errors are thrown: <code>IndexOutOfBoundsException</code> for a number which is out of
			range,
			<code>IllegalArgumentException</code> for other bad arguments, and
			<code>OpenPaveException</code> for anything else. A calculation which just returns false
			leaves its reason in <code>OpenPave.message()</code>.
		</li>
		<li>An object must not be used from two threads at once, but different objects can be.</li>
	</ul>
</article>
