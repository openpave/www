import{F as e,N as t,Ot as n,St as r,U as i,W as a,it as o,kt as s,m as c,nt as l,q as u,u as d,xt as f}from"../chunks/CQqT4kfe.js";import{n as p}from"../chunks/BPOYmvnD.js";import"../chunks/DUSG9ggG.js";import{t as m}from"../chunks/CVVXAT7Z.js";var h=e(`<meta name="description" content="Layered elastic calculation and back-calculation of pavements from MATLAB and Octave, using the OpenPave MEX file."/>`),g=e(`<article class="prose max-w-[48rem] dark:prose-invert"><h2>MATLAB and Octave</h2> <p>The <code>openpave</code> class has the functions of the <a>C API</a> as its methods. It works in MATLAB and in GNU Octave.</p> <h3>Building</h3> <p>The calculations are in a MEX file. The <a>downloads page</a> has one built for MATLAB on 64 bit Windows. Anywhere else, and for Octave, it is built from source,
		so you need a C++20 compiler that MATLAB knows about. On Windows that is Visual C++ 2022 or later;
		run <code>mex -setup C++</code> to choose it. Then, in MATLAB:</p> <!> <p><code>build</code> leaves the MEX file in that directory, and <code>test_openpave</code> checks it. To use the class from elsewhere, add the directory to the path with <code>addpath</code>. There is no DLL or header file to keep with it.</p> <h3>Layered elastic analysis</h3> <p>The methods have the same names as the C functions and the same arguments in the same order,
		except that the counts are taken from the arrays, output arrays are returned, and a failure
		is an error. Arrays can be rows or columns, of any numeric class.</p> <!> <p><code>res</code> has 27 rows and a column for each point. The rows are named in <code>openpave.names</code>, and <code>openpave.result</code> picks them out by name.</p> <p>A system can also be built up in steps, and then be changed and recalculated. <code>OP_LE_Create</code> returns a token for it, which must be given back to <code>OP_LE_Reset</code> once it is no longer needed:</p> <!> <p>While any tokens are in use the MEX file stays in memory, so <code>clear mex</code> does not
		lose them. <code>openpave.release()</code> gives all of them back at once, which is the way out
		if one has been lost.</p> <h3>Back-calculation</h3> <p>Back-calculation returns the moduli and whether it converged:</p> <!> <p>With the deflections from several drops at one place, <code>dz</code> has all of the points for
		the first drop, then the second, and so on. The drops differ in either their force or their pressure,
		not both: give a force for each drop and one pressure (or zero), or a force of zero and a pressure
		for each drop.</p> <h3>Numbering</h3> <p>Layer, load, group and result numbers count from zero, as they do in the C API. The layer
		for a point (<code>pl</code>) counts from one, with zero meaning that it is worked out from
		the depth.</p> <h3>Coming from loadlibrary</h3> <p>Scripts that loaded <code>libop.dll</code> with <code>loadlibrary</code> and called it with <code>calllib</code> can drop the library loading, the counts and the results argument:</p> <!> <p><code>help openpave</code> describes the class, <code>help openpave.OP_LE_Calc</code> (and
		so on) describes each function, and <a href="https://github.com/openpave/src/blob/master/matlab/test_openpave.m"><code>test_openpave.m</code></a> has an example of each kind of calculation.</p></article>`);function _(e,_){r(_,!0);var v=g();c(`169boe6`,e=>{var n=h();l(()=>{i.title=`OpenPave.org for MATLAB and Octave`}),t(e,n)});var y=u(a(v),2),b=u(a(y),3);n(),s(y);var x=u(y,4),S=u(a(x));n(3),s(x);var C=u(x,2);m(C,{code:`
cd matlab         % in the source
build
test_openpave
`});var w=u(C,8);m(w,{code:`
% Three layers (the last is semi-infinite), fully bonded.
h = [100 200 0];          % thickness
E = [3000 300 100];       % modulus
v = [0.35 0.35 0.35];     % Poisson's ratio
f = [1 1 1];              % friction with the layer below

% One 40 kN load at 0.7 MPa, and three points under its centre.
res = openpave.OP_LE_Calc(0, h, E, v, f, ...
    0, 0, 40e3, 0.7, 0, ...                  % ax, ay, al, ap, ar
    [0 0 0], [0 0 0], [0 100 300], ...       % px, py, pz
    [0 0 0]);                                % pl (0 for automatic)

dz = openpave.result(res, 'dzz');            % deflection at each point
s = openpave.result(res, {'sxx','syy','szz'});
`});var T=u(w,6);m(T,{code:`
OP = openpave;            % a shorter name for the class
t = OP.OP_LE_Create();
for i = 1:3
    OP.OP_LE_AddLayer(t, h(i), E(i), v(i), f(i));
end
OP.OP_LE_AddLoad(t, 0, 0, 40e3, 0.7, 0);
OP.OP_LE_AddPoint(t, 0, 0, 100, 0);
OP.OP_LE_Calculate(t, 0);
res = OP.OP_LE_Results(t);
OP.OP_LE_Reset(t);
`});var E=u(T,8);m(E,{code:`
[E, converged] = openpave.OP_LE_BackCalc(1e-4, 0, 1e-12, 12, ...
    h, [2000 200 150], v, f, 0, 0, 40e3, 0, 150, px, py, dz);
`});var D=u(E,12);m(D,{code:`
% Before:
res = zeros(27*np, 1);
[bFail, res] = calllib('libop', 'OP_LE_Calc_Matlab', iMethod, res, ...
    nl, h, E, v, f, na, ax, ay, al, ap, ar, np, px, py, pz, pl);
res = reshape(res, 27, np);

% After (a failure is now an error, so there is no bFail):
res = openpave.OP_LE_Calc(iMethod, h, E, v, f, ax, ay, al, ap, ar, ...
    px, py, pz, pl);
`}),n(2),s(v),o((e,t)=>{d(b,`href`,e),d(S,`href`,t)},[()=>p(`docs/c/`),()=>p(`downloads/`)]),t(e,v),f()}export{_ as component};