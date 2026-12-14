import{F as e,G as t,K as n,L as r,Mt as i,Tt as a,Y as o,at as s,g as c,jt as l,st as u,u as d,wt as f}from"../chunks/Cfdfr5Wk.js";import{n as p}from"../chunks/BPOYmvnD.js";import"../chunks/DUSG9ggG.js";import{t as m}from"../chunks/DcMOClC6.js";var h=r(`<meta name="description" content="Layered elastic calculation and back-calculation of pavements from Node.js, using the OpenPave library."/>`),g=r(`<article class="prose max-w-[48rem] dark:prose-invert"><h2>Node.js</h2> <p>The Node.js addon is a thin wrapper around the functions of the <a>C API</a>, for JavaScript on a server. For a web page, use the <a>WebAssembly module</a>.</p> <h3>Building</h3> <p>Meson builds the addon with the rest of the source, if it finds <code>node</code> and <code>npm install</code> has been run in the <code>node</code> directory:</p> <!> <p>That leaves <code>node/openpave.node</code> in the build directory. The library is compiled into
		it, so that one file is all that you need to load.</p> <h3>Layered elastic analysis</h3> <p>Each function has the same name as the C function and the same arguments in the same order,
		except that:</p> <ul><li>the lengths of arrays are taken from the arrays, so the count arguments are left out;</li> <li>arrays can be plain arrays or typed arrays of numbers;</li> <li>output arrays are returned as a <code>Float64Array</code>; and</li> <li>errors are thrown as exceptions.</li></ul> <!> <p>A system can also be built up in steps, and then be changed and recalculated. <code>OP_LE_Create</code> returns a token for it, which must be given back to <code>OP_LE_Reset</code> once it is no longer needed:</p> <!> <h3>Back-calculation</h3> <p><code>OP_LE_BackCalc</code> returns an object with the moduli (<code>E</code>) and whether
		the search converged:</p> <!> <p>The heat transfer functions (<code>OP_HT_Init</code>, <code>OP_HT_Step</code>, <code>OP_HT_Interpolate</code> and <code>OP_HT_Reset</code>) follow the same rules. <code>OP.version</code> has the version of the library, and <a href="https://github.com/openpave/src/blob/master/node/test.js"><code>test.js</code></a> has an example of each kind of calculation.</p></article>`);function _(r,_){a(_,!0);var v=g();c(`w556vr`,n=>{var r=h();s(()=>{t.title=`OpenPave.org for Node.js`}),e(n,r)});var y=o(n(v),2),b=o(n(y)),x=o(b,2);l(),i(y);var S=o(y,6);m(S,{code:`
cd node
npm install
cd ..
meson setup op-opt --buildtype=release
meson compile -C op-opt
`});var C=o(S,10);m(C,{code:`
const OP = require('./op-opt/node/openpave.node');

// Three layers (the last is semi-infinite), fully bonded.
const h = [100, 200, 0];          // thickness
const E = [3000, 300, 100];       // modulus
const v = [0.35, 0.35, 0.35];     // Poisson's ratio
const f = [1, 1, 1];              // friction with the layer below

// One 40 kN load at 0.7 MPa, and three points under its centre.
const res = OP.OP_LE_Calc(0, h, E, v, f,
    [0], [0], [40e3], [0.7], [0],            // ax, ay, al, ap, ar
    [0, 0, 0], [0, 0, 0], [0, 100, 300],     // px, py, pz
    [0, 0, 0]);                              // pl (0 for automatic)

// res is a Float64Array with 27 values for each point.
for (let i = 0; i < 3; i++) {
    const r = res.subarray(i * 27, (i + 1) * 27);
    console.log('szz =', r[2], 'dz =', r[14]);
}
`});var w=o(C,4);m(w,{code:`
const t = OP.OP_LE_Create();
for (let i = 0; i < h.length; i++)
    OP.OP_LE_AddLayer(t, h[i], E[i], v[i], f[i]);
OP.OP_LE_AddLoad(t, 0, 0, 40e3, 0.7, 0);
OP.OP_LE_AddPoint(t, 0, 0, 100, 0);
OP.OP_LE_Calculate(t, 0);
const all = OP.OP_LE_Results(t);
OP.OP_LE_Reset(t);
`});var T=o(w,6);m(T,{code:`
const fit = OP.OP_LE_BackCalc(1e-4, 0, 1e-12, 12,
    h, [2000, 200, 150], v, f,               // the moduli to start from
    [0], [0], [40e3], [0], [150],            // the load
    px, py, dz);                             // the measured bowl
console.log(fit.E, fit.converged);
`}),l(2),i(v),u((e,t)=>{d(b,`href`,e),d(x,`href`,t)},[()=>p(`docs/c/`),()=>p(`docs/wasm/`)]),e(r,v),f()}export{_ as component};