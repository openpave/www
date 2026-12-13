import{F as e,N as t,Ot as n,St as r,U as i,W as a,it as o,kt as s,m as c,nt as l,q as u,u as d,xt as f}from"../chunks/CQqT4kfe.js";import{n as p}from"../chunks/BPOYmvnD.js";import"../chunks/DUSG9ggG.js";import{t as m}from"../chunks/CVVXAT7Z.js";var h=e(`<meta name="description" content="Layered elastic calculation and back-calculation of pavements in the browser, using the OpenPave WebAssembly module."/>`),g=e(`<article class="prose max-w-[48rem] dark:prose-invert"><h2>WebAssembly</h2> <p>The WebAssembly module runs the calculations in a web browser, with nothing sent to a
		server. It is what the <a>calculators on this site</a> use. Unlike the
		other bindings, it has the C++ classes themselves, with their C++ names.</p> <h3>Building</h3> <p>The <a>downloads page</a> has the module built, which is all
		that most pages need. To build it yourself you need <a href="https://emscripten.org">Emscripten</a>. With the emsdk environment active:</p> <!> <p>That gives <code>openpave.js</code> and <code>openpave.wasm</code>, which have to be served
		from the same place. <code>openpave.js</code> is an ES module, which works in a browser and
		in Node.js. It does not use <code>eval</code>, so it works on pages with a strict content
		security policy.</p> <h3>Layered elastic analysis</h3> <!> <p>That prints a vertical stress of −0.5212 MPa and a deflection of 0.5106 mm, 50 mm below the
		centre of the load. If you get those, the module is working.</p> <p><code>addlayer</code> takes a fourth argument for the friction with the layer below, and <code>addpoint</code> a second for the layer that the point is in. <code>calculate</code> takes one of the values of <code>openpave.LEsystem.resulttype</code> to choose a method (<code>all</code>, <code>fast</code>, <code>dirty</code>) or to calculate only the deflections (<code>disp</code>, <code>fastdisp</code>, <code>dirtydisp</code>). <code>calc_accurate()</code>, <code>calc_odemark()</code> and <code>calc_fastnum()</code> are
		the other methods.</p> <p>The directions for a result are <code>xx</code>, <code>yy</code>, <code>zz</code>, <code>xy</code>, <code>xz</code> and <code>yz</code>, the principal values <code>p1</code> to <code>p3</code>, and the principal shears <code>s1</code> to <code>s3</code>.</p> <h3>Back-calculation</h3> <p><code>LEbackcalc</code> is an <code>LEsystem</code> which also takes measured deflections. <code>backcalc()</code> changes the moduli of its layers to match them:</p> <!> <p><code>setup</code> sets the precision, the noise, the tolerance and the largest number of
		iterations for the search, before <code>backcalc</code> is called. With these, the search
		converges on moduli of about 4450, 681 and 105 MPa. If it does not converge, <code>backcalc</code> returns false and the layers have the best moduli that it found.</p> <h3>Memory</h3> <p>JavaScript does not free C++ objects. Every object which you make with <code>new</code> has
		to be given back with <code>delete()</code>, as in the examples. The objects which the
		system hands you, such as a result or a layer, belong to the system and are not deleted.</p></article>`);function _(e,_){r(_,!0);var v=g();c(`wf21wv`,e=>{var n=h();l(()=>{i.title=`OpenPave.org for WebAssembly`}),t(e,n)});var y=u(a(v),2),b=u(a(y));n(),s(y);var x=u(y,4),S=u(a(x));n(3),s(x);var C=u(x,2);m(C,{code:`
meson setup op-wasm --cross-file wasm/emscripten.ini --buildtype=release
meson compile -C op-wasm
`});var w=u(C,6);m(w,{code:`
import OP from './openpave.js';

const openpave = await OP();

const LE = new openpave.LEsystem();
// Three layers (the last is semi-infinite): thickness, modulus and
// Poisson's ratio.
LE.addlayer(100, 3000, 0.35);
LE.addlayer(200, 300, 0.35);
LE.addlayer(0, 100, 0.35);
// A 40 kN load at 0.7 MPa: force, pressure and radius, with zero for
// the one to work out.
const centre = new openpave.point2d(0, 0);
LE.addload(centre, 40e3, 0.7, 0);
const p = new openpave.point3d(0, 0, 50);
LE.addpoint(p, 0);                // in the first layer
if (LE.calculate()) {
    const d = LE.result(p, 0);
    const { type, direction } = openpave.pavedata;
    console.log('szz =', d.result(type.stress, direction.zz), 'MPa');
    console.log('dz =', d.result(type.deflct, direction.zz), 'mm');
}
// Objects made with new are C++ objects, and have to be deleted.
p.delete();
centre.delete();
LE.delete();
`});var T=u(w,12);m(T,{code:`
// The deflections measured on the surface: offset from the load and
// deflection, in mm.
const measured = [[0, 0.365], [200, 0.296], [300, 0.257], [450, 0.209],
    [600, 0.173], [900, 0.124], [1200, 0.093], [1500, 0.073]];

const bowl = new openpave.LEbackcalc();
// The moduli to start from.
bowl.addlayer(100, 2000, 0.35);
bowl.addlayer(200, 200, 0.35);
bowl.addlayer(0, 150, 0.35);
// A 40 kN load on a plate with a radius of 150 mm.
const plate = new openpave.point2d(0, 0);
bowl.addload(plate, 40e3, 0, 150);
plate.delete();
for (const [x, dz] of measured) {
    const at = new openpave.point3d(x, 0, 0);
    bowl.adddefl(at, dz);
    at.delete();
}
// The precision, the noise, the tolerance and the most iterations.
bowl.setup(1e-4, 0, 1e-12, 12);
const converged = bowl.backcalc();
console.log(converged ? 'converged' : 'did not converge');
for (let i = 0; i < bowl.layers; i++)
    console.log('E' + (i + 1), '=', bowl.layer(i).emod, 'MPa');
bowl.delete();
`}),n(6),s(v),o((e,t)=>{d(b,`href`,e),d(S,`href`,t)},[()=>p(`let/`),()=>p(`downloads/`)]),t(e,v),f()}export{_ as component};