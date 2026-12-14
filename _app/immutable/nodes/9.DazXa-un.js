import{F as e,G as t,K as n,L as r,Mt as i,Tt as a,Y as o,at as s,g as c,jt as l,st as u,u as d,wt as f}from"../chunks/Cfdfr5Wk.js";import{n as p}from"../chunks/BPOYmvnD.js";import"../chunks/DUSG9ggG.js";var m=r(`<meta name="description" content="Layered elastic calculation and back-calculation of pavements in Excel, using the OpenPave workbook and its functions."/>`),h=r(`<article class="prose max-w-[48rem] dark:prose-invert"><h2>Excel</h2> <p><code>openpave.xlsm</code> is a workbook which does layered elastic calculations and back-calculation
		in Excel. It calls the same library as everything else, from Visual Basic.</p> <p>The workbook and the libraries that it needs are in one zip file on the <a>downloads page</a>.</p> <h3>Getting it to run</h3> <p>The workbook needs Excel on Windows, with the library in the same folder: <code>libop64.dll</code> for 64 bit Excel, or <code>libop.dll</code> for 32 bit Excel. That must
		be a folder on the computer, not one that Excel opens through a web address, as it does for some
		cloud storage. Macros have to be enabled.</p> <p>Excel will not run the macros in a workbook which came from the internet until it has been
		unblocked. After taking the files out of the zip file:</p> <ol><li>Right click on <code>openpave.xlsm</code>, choose Properties, and tick Unblock.</li> <li>Open the workbook and choose Enable Content.</li></ol> <p>It does not work in Excel on a Mac, because Excel there will no longer load a library like
		this one.</p> <h3>The sheets</h3> <ul><li><strong>Layer Elastic</strong> calculates the deflections, stresses and strains at any number
			of points, for a set of layers and circular loads.</li> <li><strong>Backcalculation</strong> finds the layer moduli which best reproduce a measured deflection
			bowl. It starts from the moduli in the layer table, and replaces them with its answer.</li> <li><strong>Manual Backcalculation</strong> shows the deflection bowl for the moduli in the layer
			table beside the measured one, so that you can adjust them yourself. The Snapshot button keeps
			a copy of the layers and the bowl below the tables, to compare with later attempts.</li> <li><strong>DCP</strong> analyses dynamic cone penetrometer tests, one to a column: the blows
			to reach 800 mm, the balance number, the mean DN of the layers you define and the layers which
			it redefines from the test. The Report button makes a page for the test which holds the selected
			cell, with the layer tables and plots, and opens it in your browser.</li></ul> <p>Every sheet recalculates as soon as one of its tables is edited. The tables grow as you fill
		in their blank last row, and a row which is cleared is removed. Cells which are not valid
		are marked, and nothing is calculated until they are fixed.</p> <h3>Units</h3> <p>Unlike the other bindings, the workbook has fixed units: lengths in mm, loads in kN, moduli
		in MPa, and pressures and stresses in kPa. Compression is negative, and shear strains are
		engineering strains.</p> <p>The bowl is measured on the surface along the X axis, and the error below it is the root of
		the sum of the squared errors. On the Backcalculation sheet the cell below the settings says
		whether the search converged. If it did not, the moduli are the best that it found.</p> <h3>Building on it</h3> <p>All of the Visual Basic is in <code>Module1</code>, which you can read with Alt+F11. It
		shows how to declare and call the <a>C API</a> from Visual Basic, if
		you want to use the calculations in a workbook of your own. The source has the same code exported
		as text, and the instructions for packaging the workbook with the libraries.</p></article>`);function g(r,g){a(g,!0);var _=h();c(`1tnulgo`,n=>{var r=m();s(()=>{t.title=`OpenPave.org for Excel`}),e(n,r)});var v=o(n(_),4),y=o(n(v));l(),i(v);var b=o(v,26),x=o(n(b),3);l(),i(b),i(_),u((e,t)=>{d(y,`href`,e),d(x,`href`,t)},[()=>p(`downloads/`),()=>p(`docs/c/`)]),e(r,_),f()}export{g as component};