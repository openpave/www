<script lang="ts">
import { resolve } from '$app/paths';
import Code from '#lib/Code.svelte';

const calc = `
#include <stdio.h>
#include "libop.h"

int main(void)
{
    /* Three layers (the last is semi-infinite), fully bonded. */
    double h[] = {100, 200, 0};         /* thickness */
    double E[] = {3000, 300, 100};      /* modulus */
    double v[] = {0.35, 0.35, 0.35};    /* Poisson's ratio */
    double f[] = {1, 1, 1};             /* friction with the layer below */
    /* One 40 kN load at 0.7 MPa, and three points under its centre. */
    double ax[] = {0}, ay[] = {0}, al[] = {40e3}, ap[] = {0.7}, ar[] = {0};
    double px[] = {0, 0, 0}, py[] = {0, 0, 0}, pz[] = {0, 100, 300};
    unsigned pl[] = {0, 0, 0};          /* 0 for automatic */
    double res[3][27];
    int i;

    if (OP_LE_Calc(0, 3, h, E, v, f, 1, ax, ay, al, ap, ar,
            3, px, py, pz, pl, res) != 0)
        return 1;
    for (i = 0; i < 3; i++)
        printf("z = %g: szz = %g MPa, dz = %g mm\\n",
            pz[i], res[i][2], res[i][14]);
    return 0;
}
`;

const token = `
long t = OP_LE_Create();
for (i = 0; i < 3; i++)
    OP_LE_AddLayer(t, h[i], E[i], v[i], f[i]);
OP_LE_AddLoad(t, 0, 0, 40e3, 0.7, 0);
OP_LE_AddPoint(t, 0, 0, 100, 0);
OP_LE_Calculate(t, 0);
OP_LE_Result(t, 0, res[0]);
OP_LE_Reset(t);
`;

const backcalc = `
int OP_LE_BackCalc(
    double p,                /* Precision (typically 1e-4 mm) */
    double n,                /* Noise (typically 5e-4 mm) */
    double t,                /* Tolerance (typically < 1e-12) */
    unsigned m,              /* Maximum iterations (typically 12) */
    unsigned nl, const double *h, double *E,
    const double *v, const double *f,
    unsigned na, const double *ax, const double *ay,
    const double *al, const double *ap, const double *ar,
    unsigned np,             /* Number of points in the bowl */
    unsigned nd,             /* Number of drops */
    const double *px, const double *py,
    const double *dz);       /* Deflections */
`;

const thermal = `
long OP_HT_Init(unsigned nl, const double *h, const double *D,
    unsigned nn, const double *nd, const double *nt,
    unsigned nw, double dt);
int OP_HT_Step(long token, unsigned nt, const double *tt, double tb);
int OP_HT_Interpolate(long token, unsigned np, const double *pd,
    double *pt);
int OP_HT_Reset(long token);
`;
</script>

<svelte:head>
	<title>OpenPave.org C API</title>
	<meta
		name="description"
		content="The C API of the OpenPave library: layered elastic calculation and back-calculation from C and any language that can call it."
	/>
</svelte:head>

<article class="prose max-w-[48rem] dark:prose-invert">
	<h2>C API</h2>

	<p>
		<code>libop</code> is a shared library with plain C functions, for any language that can
		call one. The Python, MATLAB and Node.js bindings wrap these same functions, and the Excel
		workbook calls them from Visual Basic. They are all declared in
		<a href="https://github.com/openpave/src/blob/master/libop/libop.h">
			<code>libop.h</code>
		</a>.
	</p>

	<h3>Building</h3>

	<p>
		The <a href={resolve('downloads/')}>downloads page</a> has the libraries built for Windows, Linux
		and macOS.
	</p>

	<p>
		The normal Meson build makes the library in the <code>libop</code> directory of the build
		directory: <code>libop.dll</code> on Windows, and <code>libop.so</code> or
		<code>libop.dylib</code> elsewhere. Build it with <code>-Db_vscrt=mt</code> on Windows if it has
		to work on a computer with nothing else installed.
	</p>

	<h3>One call</h3>

	<p>
		<code>OP_LE_Calc</code> does a whole layered elastic calculation. The arrays for the layers, the
		loads and the points each follow their count, and the results come back with 27 values for each
		point.
	</p>

	<Code code={calc} />

	<p>
		The functions return zero if they worked. The first argument chooses the method: 0 for the
		default, 1 for the fast one, 2 for the quick one, 3 for the method of equivalent
		thicknesses, 4 for its numerical version, and 255 for the slow and exact one.
	</p>

	<h3>A system that you keep</h3>

	<p>
		A system can also be built up in steps, and then be changed and recalculated without setting
		it up again. <code>OP_LE_Create</code> returns a token for it, which is never zero, and
		which must be given back to <code>OP_LE_Reset</code> once it is no longer needed.
	</p>

	<Code code={token} />

	<table>
		<thead>
			<tr>
				<th>To</th>
				<th>Functions</th>
			</tr>
		</thead>
		<tbody>
			<tr>
				<td>Change the layers</td>
				<td>
					<code>OP_LE_AddLayer</code>, <code>OP_LE_InsertLayer</code>,
					<code>OP_LE_RemoveLayer</code>, <code>OP_LE_RemoveLayers</code>
				</td>
			</tr>
			<tr>
				<td>Change the loads</td>
				<td>
					<code>OP_LE_AddLoad</code>, <code>OP_LE_RemoveLoad</code>,
					<code>OP_LE_RemoveLoads</code>
				</td>
			</tr>
			<tr>
				<td>Keep several sets of loads</td>
				<td>
					<code>OP_LE_AddGroupLoad</code>, <code>OP_LE_RemoveGroupLoad</code>,
					<code>OP_LE_RemoveGroup</code>, <code>OP_LE_RemoveAllLoadGroups</code>,
					<code>OP_LE_NumGroups</code>
				</td>
			</tr>
			<tr>
				<td>Change the points</td>
				<td>
					<code>OP_LE_AddPoint</code>, <code>OP_LE_RemovePoint</code>,
					<code>OP_LE_RemovePoints</code>
				</td>
			</tr>
			<tr>
				<td>Calculate</td>
				<td><code>OP_LE_Calculate</code></td>
			</tr>
			<tr>
				<td>Read the results</td>
				<td>
					<code>OP_LE_NumResults</code>, <code>OP_LE_Result</code>,
					<code>OP_LE_Results</code>,
					<code>OP_LE_GroupResult</code>, <code>OP_LE_GroupResults</code>
				</td>
			</tr>
		</tbody>
	</table>

	<p>
		Layer, load, group and result numbers count from zero. The layer for a point counts from
		one, with zero meaning that it is worked out from the depth.
	</p>

	<h3>Back-calculation</h3>

	<Code code={backcalc} />

	<p>
		<code>E</code> has the moduli to start from, and is changed to the ones which were found.
		Unlike the other functions, this returns 1 if the search converged and 0 if it did not, with
		the best moduli that it found either way. It returns -1 if it failed, which leaves
		<code>E</code> alone.
	</p>

	<p>
		With the deflections from several drops at one place, <code>dz</code> has all of the points for
		the first drop, then the second, and so on. The drops differ in either their force or their pressure,
		not both.
	</p>

	<h3>Heat transfer</h3>

	<Code code={thermal} />

	<p>
		<code>OP_HT_Init</code> takes the thickness and the diffusivity of each layer, the depth and
		the starting temperature of each node, the bandwidth (1, 2 or 4) and the time step. It
		returns a token, or zero if it failed. <code>OP_HT_Step</code> takes a step for each of the
		temperatures at the top that it is given, with one temperature at the bottom, and
		<code>OP_HT_Interpolate</code> gives the temperatures at any depths.
	</p>
</article>
