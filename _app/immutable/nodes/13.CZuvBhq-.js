import{F as e,G as t,K as n,L as r,Mt as i,Tt as a,Y as o,at as s,g as c,jt as l,st as u,u as d,wt as f}from"../chunks/Cfdfr5Wk.js";import{n as p}from"../chunks/BPOYmvnD.js";import"../chunks/DUSG9ggG.js";import{t as m}from"../chunks/DcMOClC6.js";var h=r(`<meta name="description" content="Layered elastic calculation and back-calculation of pavements from Python, using the OpenPave package."/>`),g=r(`<article class="prose max-w-[48rem] dark:prose-invert"><h2>Python</h2> <p>The <code>openpave</code> module has a few classes which are easy to use from Python, and
		under them every function of the <a>C API</a>.</p> <h3>Installing</h3> <p>The module needs Python 3.9 or later, and has no other dependencies. The <a>downloads page</a> has wheels for 64 bit Windows, Linux on
		x86-64 and macOS on Apple silicon. Download the one for your computer and give it to <code>pip install</code>.</p> <p>Anywhere else the module is built from source, which needs a C++20 compiler (Visual C++
		2022, or a recent GCC or Clang):</p> <!> <p>From a copy of the source, <code>pip install .</code> at the top does the same.</p> <h3>Layered elastic analysis</h3> <!> <p>A load is a circle, given by any two of its <code>force</code>, <code>pressure</code> and <code>radius</code>. Each of the 27 result names gives an <code>array.array</code> with a
		value for each point, and <code>res.values</code> has all of them. With numpy, <code>numpy.asarray(res.values).reshape(-1, 27)</code> does not copy.</p> <p><code>s.layers</code>, <code>s.loads</code> and <code>s.points</code> are ordinary lists, so change
		them however you like and calculate again:</p> <!> <p>The methods are <code>'default'</code>, <code>'fast'</code>, <code>'dirty'</code>, <code>'accurate'</code>, <code>'odemark'</code> and <code>'fastnum'</code>.</p> <h3>Back-calculation</h3> <p>Back-calculation starts from the moduli which the layers have, and changes them to the ones
		which best fit deflections measured on the surface:</p> <!> <h3>Heat transfer</h3> <p><code>FemThermal</code> steps the temperatures in the layers through time:</p> <!> <h3>The C API functions</h3> <p>The functions of the C API are in the module too, for anything that the classes do not cover
		(load groups, for one) and for code which was written for the library in another language.
		They have the same names and the same arguments in the same order, except that:</p> <ul><li>the lengths of arrays are taken from the arrays, so the count arguments are left out;</li> <li>arrays can be any sequence of numbers, including numpy arrays;</li> <li>output arrays are returned as an <code>array.array('d')</code>, with 27 values for each
			point, one point after another; and</li> <li>errors are raised as exceptions.</li></ul> <!> <p><code>help(openpave)</code> has the details of everything, and <a href="https://github.com/openpave/src/blob/master/python/test.py"><code>test.py</code></a> has an example of each kind of calculation.</p></article>`);function _(r,_){a(_,!0);var v=g();c(`1tnkvsp`,n=>{var r=h();s(()=>{t.title=`OpenPave.org for Python`}),e(n,r)});var y=o(n(v),2),b=o(n(y),3);l(),i(y);var x=o(y,4),S=o(n(x));l(3),i(x);var C=o(x,4);m(C,{code:`
pip install git+https://github.com/openpave/src.git
`});var w=o(C,6);m(w,{code:`
import openpave

s = openpave.LESystem()
# Three layers (the last is semi-infinite): thickness, modulus and
# Poisson's ratio.
s.add_layer(100, 3000, 0.35)
s.add_layer(200, 300, 0.35)
s.add_layer(0, 100, 0.35)
# A 40 kN load at 0.7 MPa, and three points under its centre.
s.add_load(0, 0, force=40e3, pressure=0.7)
for z in (0, 100, 300):
    s.add_point(0, 0, z)
res = s.calculate()
print(res.szz[1], res.dzz[1])     # at the second point
print(res[1]['szz'])              # the same vertical stress
`});var T=o(w,6);m(T,{code:`
s.layers[0].modulus = 5000
del s.points[1:]
res = s.calculate('accurate')     # a slower, more exact method
`});var E=o(T,8);m(E,{code:`
fit = s.backcalculate(x=[0, 200, 300, 450, 600, 900, 1200, 1500],
    deflections=[0.365, 0.296, 0.257, 0.209, 0.173, 0.124, 0.093, 0.073])
print(fit.moduli, fit.converged, fit.error)
`});var D=o(E,6);m(D,{code:`
with openpave.FemThermal([100, 200], [0.5, 0.5],      # the layers
        [0, 50, 100, 200, 300], [20]*5) as t:           # the nodes
    t.step(top=35, bottom=20)
    print(t.interpolate([25, 150]))
`});var O=o(D,8);m(O,{code:`
import openpave as OP

h = [100, 200, 0]         # thickness
E = [3000, 300, 100]      # modulus
v = [0.35, 0.35, 0.35]    # Poisson's ratio
f = [1, 1, 1]             # friction with the layer below

res = OP.OP_LE_Calc(0, h, E, v, f,
    [0], [0], [40e3], [0.7], [0],            # ax, ay, al, ap, ar
    [0, 0, 0], [0, 0, 0], [0, 100, 300],     # px, py, pz
    [0, 0, 0])                               # pl (0 for automatic)
`}),l(2),i(v),u((e,t)=>{d(b,`href`,e),d(S,`href`,t)},[()=>p(`docs/c/`),()=>p(`downloads/`)]),e(r,v),f()}export{_ as component};