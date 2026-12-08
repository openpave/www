// This code implements the `-sMODULARIZE` settings by taking the generated
// JS program code (INNER_JS_CODE) and wrapping it in a factory function.

// When targeting node and ES6 we use `await import ..` in the generated code
// so the outer function needs to be marked as async.
async function OP(moduleArg = {}) {
  var Module = moduleArg;
(function() {
  function a(d) {
    d = d.split("-")[0];
    for (d = d.split(".").slice(0, 3); d.length < 3;) {
      d.push("00");
    }
    d = d.map(e => e.padStart(2, "0"));
    return d.join("");
  }
  if (typeof process !== "undefined" && !process.versions?.ka && typeof Deno === "undefined") {
    var b = process.versions?.node ? a(process.versions.node) : 2147483647;
    if (b < 180300) {
      throw Error(`This emscripten-generated code requires node v18.3.0 (detected v${[b / 1E4 | 0, (b / 100 | 0) % 100, b % 100].join(".")})`);
    }
  }
  if (b = typeof navigator !== "undefined" && navigator.userAgent) {
    var c = b.includes("Safari/") && !b.includes("Chrome/") && b.match(/Version\/(\d+\.?\d*\.?\d*)/) ? a(b.match(/Version\/(\d+\.?\d*\.?\d*)/)[1]) : 2147483647;
    if (c < 150400) {
      throw Error(`This emscripten-generated code requires Safari v15.4.0 (detected v${c})`);
    }
    c = b.match(/Firefox\/(\d+(?:\.\d+)?)/) ? parseFloat(b.match(/Firefox\/(\d+(?:\.\d+)?)/)[1]) : 2147483647;
    if (c < 92) {
      throw Error(`This emscripten-generated code requires Firefox v92 (detected v${c})`);
    }
    b = b.match(/Chrome\/(\d+(?:\.\d+)?)/) ? parseFloat(b.match(/Chrome\/(\d+(?:\.\d+)?)/)[1]) : 2147483647;
    if (b < 93) {
      throw Error(`This emscripten-generated code requires Chrome v93 (detected v${b})`);
    }
  }
})();
var aa = !!globalThis.window, ba = !!globalThis.WorkerGlobalScope, ca = globalThis.process?.versions?.node && globalThis.process?.type != "renderer", da = !aa && !ca && !ba;
if (ca) {
  let {createRequire:a} = await import("node:module");
  var ea = a(import.meta.url);
}
var fa = import.meta.url, ha = "", ia, ja;
if (ca) {
  if (!globalThis.process?.versions?.node || globalThis.process?.type == "renderer") {
    throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
  }
  var ka = ea("node:fs");
  fa.startsWith("file:") && (ha = ea("node:path").dirname(ea("node:url").fileURLToPath(fa)) + "/");
  ja = a => {
    a = la(a) ? new URL(a) : a;
    a = ka.readFileSync(a);
    l(Buffer.isBuffer(a));
    return a;
  };
  ia = async a => {
    a = la(a) ? new URL(a) : a;
    a = ka.readFileSync(a, void 0);
    l(Buffer.isBuffer(a));
    return a;
  };
  process.argv.slice(2);
} else if (!da) {
  if (aa || ba) {
    try {
      ha = (new URL(".", fa)).href;
    } catch {
    }
    if (!globalThis.window && !globalThis.WorkerGlobalScope) {
      throw Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");
    }
    ia = async a => {
      l(!la(a), "readAsync does not work with file:// URLs");
      a = await fetch(a, {credentials:"same-origin"});
      if (a.ok) {
        return a.arrayBuffer();
      }
      throw Error(a.status + " : " + a.url);
    };
  } else {
    throw Error("environment detection error");
  }
}
var ma = console.log.bind(console), u = console.error.bind(console);
l(!ba, "worker environment detected but not enabled at build time (add `worker` to `-sENVIRONMENT` to enable)");
l(!da, "shell environment detected but not enabled at build time (add `shell` to `-sENVIRONMENT` to enable)");
globalThis.WebAssembly || u("no native wasm support detected");
var na = !1;
function l(a, b) {
  a || y("Assertion failed" + (b ? ": " + b : ""));
}
var la = a => a.startsWith("file://");
class z extends Error {
}
class oa extends z {
  constructor(a) {
    super(a);
    var b = this.N = a;
    a = C();
    var c = pa(4), d = pa(4);
    qa(b, c, d);
    b = D[c >> 2];
    d = D[d >> 2];
    c = E(b);
    F(b);
    if (d) {
      var e = E(d);
      F(d);
    }
    G(a);
    [this.name, this.message] = [c, e];
  }
}
var ra = new Int16Array(1), sa = new Int8Array(ra.buffer);
ra[0] = 25459;
sa[0] === 115 && sa[1] === 99 || y("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
function ta(a) {
  var b = Module[a], c = `Attempt to modify \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`;
  Array.isArray(b) && (b = new Proxy(b, {set() {
    y(c);
    return !1;
  }, defineProperty() {
    y(c);
    return !1;
  }, deleteProperty() {
    y(c);
    return !1;
  }}));
  Object.defineProperty(Module, a, {configurable:!0, get() {
    return b;
  }, set() {
    y(c);
  }});
}
function H(a) {
  return () => l(!1, `call to '${a}' via reference taken before Wasm module initialization`);
}
function I(a) {
  Object.getOwnPropertyDescriptor(Module, a) && y(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
}
function ua(a) {
  Object.getOwnPropertyDescriptor(Module, a) || Object.defineProperty(Module, a, {configurable:!0, get() {
    var b = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
    a !== "FS_createPath" && a !== "FS_createDataFile" && a !== "FS_createPreloadedFile" && a !== "FS_preloadFile" && a !== "FS_unlink" && a !== "addRunDependency" && a !== "FS_createLazyFile" && a !== "FS_createDevice" && a !== "removeRunDependency" || (b += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you");
    y(b);
  }});
}
function va() {
  var a = wa();
  l((a & 3) == 0);
  a == 0 && (a += 4);
  D[a >> 2] = 34821223;
  D[a + 4 >> 2] = 2310721022;
  D[0] = 1668509029;
}
function xa(a) {
  return "0x" + (a >>> 0).toString(16).padStart(8, "0");
}
function ya() {
  if (!na) {
    var a = wa();
    a == 0 && (a += 4);
    var b = D[a >> 2], c = D[a + 4 >> 2];
    b == 34821223 && c == 2310721022 || y(`Stack overflow! Stack cookie has been overwritten at ${za(a)}, expected hex dwords ${xa(2310721022)} and ${xa(34821223)}, but received ${xa(c)} ${xa(b)}`);
    D[0] != 1668509029 && y("Runtime error: The application has corrupted its heap memory area (address zero)!");
  }
}
var Aa = !1;
function Ba() {
  if (!K?.buffer?.resizable) {
    var a = Ca.buffer;
    K = new Int8Array(a);
    Da = new Int16Array(a);
    L = new Uint8Array(a);
    M = new Uint16Array(a);
    Ea = new Int32Array(a);
    D = new Uint32Array(a);
    Fa = new Float32Array(a);
    Ga = new Float64Array(a);
    Ha = new BigInt64Array(a);
    Ia = new BigUint64Array(a);
  }
}
l(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
function Ja() {
  var a = Module.preRun;
  a && (typeof a === "function" && (a = [a]), Ka.push(...a));
  ta("preRun");
  for (a = Ka; a.length > 0;) {
    a.shift()(Module);
  }
}
function La() {
  ya();
  var a = Module.postRun;
  a && (typeof a === "function" && (a = [a]), Ma.push(...a));
  ta("postRun");
  for (a = Ma; a.length > 0;) {
    a.shift()(Module);
  }
}
function y(a) {
  Module.onAbort?.(a);
  a = `Aborted(${a})`;
  u(a);
  na = !0;
  throw new WebAssembly.RuntimeError(a);
}
function Na() {
  y("Filesystem support (FS) was not included. The problem is that you are using files from JS, but files were not used from C/C++, so filesystem support was not auto-included. You can force-include filesystem support with -sFORCE_FILESYSTEM");
}
function O(a, b, c) {
  l(b);
  return (...d) => {
    l(Aa, `native function \`${a}\` called before runtime initialization`);
    l(d.length <= c, `native function \`${a}\` called with ${d.length} args but expects ${c}`);
    return b(...d);
  };
}
var Oa;
async function Pa(a) {
  try {
    return await ia(a);
  } catch {
  }
  if (ja) {
    a = ja(a);
  } else {
    throw "both async and sync fetching of the wasm failed";
  }
  return a;
}
async function Qa(a, b) {
  try {
    var c = await Pa(a);
    return await WebAssembly.instantiate(c, b);
  } catch (d) {
    u(`failed to asynchronously prepare wasm: ${d}`), la(a) && u(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), y(d);
  }
}
async function Ra(a) {
  var b = Oa;
  if (!ca) {
    try {
      var c = fetch(b, {credentials:"same-origin"});
      return await WebAssembly.instantiateStreaming(c, a);
    } catch (d) {
      u(`wasm streaming compile failed: ${d}`), u("falling back to ArrayBuffer instantiation");
    }
  }
  return Qa(b, a);
}
var Ea, K, D, Ma = [], Ka = [];
function za(a) {
  l(typeof a === "number", `ptrToString expects a number, got ${typeof a}`);
  return "0x" + (a >>> 0).toString(16).padStart(8, "0");
}
var Sa = a => G(a), Wa = () => C(), Ya = a => {
  Xa ||= {};
  Xa[a] || (Xa[a] = 1, ca && (a = "warning: " + a), u(a));
}, Xa, L, Za = globalThis.TextDecoder && new TextDecoder(), $a = (a, b, c, d) => {
  c = b + c;
  if (d) {
    return c;
  }
  for (; a[b] && !(b >= c);) {
    ++b;
  }
  return b;
}, ab = (a, b = 0, c, d) => {
  c = $a(a, b, c, d);
  if (c - b > 16 && a.buffer && Za) {
    return Za.decode(a.subarray(b, c));
  }
  for (d = ""; b < c;) {
    var e = a[b++];
    if (e & 128) {
      var f = a[b++] & 63;
      if ((e & 224) == 192) {
        d += String.fromCharCode((e & 31) << 6 | f);
      } else {
        var g = a[b++] & 63;
        (e & 240) == 224 ? e = (e & 15) << 12 | f << 6 | g : ((e & 248) != 240 && Ya(`Invalid UTF-8 leading byte ${za(e)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), e = (e & 7) << 18 | f << 12 | g << 6 | a[b++] & 63);
        e < 65536 ? d += String.fromCharCode(e) : (e -= 65536, d += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023));
      }
    } else {
      d += String.fromCharCode(e);
    }
  }
  return d;
}, bb = {}, E = (a, b, c) => {
  l(typeof a === "number", `UTF8ToString expects a number (got ${typeof a})`);
  var d = b == null && a >= 65536 && a < 99692;
  if (d) {
    var e = bb[a];
    if (e != null) {
      return e;
    }
  }
  e = a ? ab(L, a, b, c) : "";
  d && (bb[a] = e);
  return e;
};
class cb {
  constructor(a) {
    this.N = a;
    this.i = a - 24;
  }
  init(a, b) {
    D[this.i + 16 >> 2] = 0;
    D[this.i + 4 >> 2] = a;
    D[this.i + 8 >> 2] = b;
  }
}
var db = [], eb = 0, fb = null, ib = a => {
  var b = fb?.N;
  if (!b) {
    return gb(0), 0;
  }
  var c = new cb(b);
  D[c.i + 16 >> 2] = b;
  var d = D[c.i + 4 >> 2];
  if (!d) {
    return gb(0), b;
  }
  for (var e of a) {
    if (!e || e === d) {
      break;
    }
    if (hb(e, d, c.i + 16)) {
      return gb(e), b;
    }
  }
  gb(d);
  return b;
}, jb = {}, P = a => {
  var b = a, c = a >= 65536 && a < 99692;
  if (c) {
    var d = jb[b];
    if (d != null) {
      return d;
    }
  }
  for (d = "";;) {
    var e = L[a++];
    if (!e) {
      break;
    }
    d += String.fromCharCode(e);
  }
  c && (jb[b] = d);
  return d;
}, Q = a => {
  if (a === null) {
    return "null";
  }
  var b = typeof a;
  return b === "object" || b === "array" || b === "function" ? a.toString() : "" + a;
}, kb = (a, b, c, d) => {
  if (b < c || b > d) {
    throw new TypeError(`Passing a number "${Q(b)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${c}, ${d}]!`);
  }
}, Da, Ha, M, Ia, lb = (a, b, c) => {
  switch(b) {
    case 1:
      return c ? d => K[d] : d => L[d];
    case 2:
      return c ? d => Da[d >> 1] : d => M[d >> 1];
    case 4:
      return c ? d => Ea[d >> 2] : d => D[d >> 2];
    case 8:
      return c ? d => Ha[d >> 3] : d => Ia[d >> 3];
    default:
      throw new TypeError(`invalid integer width (${b}): ${a}`);
  }
}, mb = {}, R = {};
class S extends Error {
  constructor(a) {
    super(a);
    this.name = "BindingError";
  }
}
var nb = a => {
  throw new S(a);
}, ob = {};
function pb(a, b, c = {}) {
  var d = b.name;
  if (!a) {
    throw new S(`type "${d}" must have a positive integer typeid pointer`);
  }
  if (R[a]) {
    if (c.$) {
      return;
    }
    throw new S(`Cannot register type '${d}' twice`);
  }
  R[a] = b;
  delete ob[a];
  mb[a] && (b = mb[a], delete mb[a], b.forEach(e => e()));
}
function T(a, b, c = {}) {
  return pb(a, b, c);
}
var qb = (a, b, c) => {
  if (b === c) {
    return a;
  }
  if (void 0 === c.v) {
    return null;
  }
  a = qb(a, b, c.v);
  return a === null ? null : c.X(a);
}, rb = new Map(), sb = (a, b) => {
  if (b === void 0) {
    throw new S("ptr should not be undefined");
  }
  for (; a.v;) {
    b = a.K(b), a = a.v;
  }
  return rb.get(b);
};
class tb extends Error {
  constructor(a) {
    super(a);
    this.name = "InternalError";
  }
}
var vb = (a, b) => {
  if (!b.m || !b.i) {
    throw new tb("makeClassHandle requires ptr and ptrType");
  }
  if (!!b.A !== !!b.o) {
    throw new tb("Both smartPtrType and smartPtr must be specified");
  }
  b.count = {value:1};
  return ub(Object.create(a, {h:{value:b, writable:!0}}));
}, wb = {};
function xb(a) {
  function b() {
    return this.M ? vb(this.j.D, {m:this.da, i:c, A:this, o:a}) : vb(this.j.D, {m:this, i:a});
  }
  var c = this.Z(a);
  if (!c) {
    return this.S(a), null;
  }
  var d = sb(this.j, c);
  if (void 0 !== d) {
    if (0 === d.h.count.value) {
      return d.h.i = c, d.h.o = a, d.clone();
    }
    d = d.clone();
    this.S(a);
    return d;
  }
  d = this.j.Y(c);
  d = wb[d];
  if (!d) {
    return b.call(this);
  }
  d = this.L ? d.W : d.pointerType;
  var e = qb(c, this.j, d.j);
  return e === null ? b.call(this) : this.M ? vb(d.j.D, {m:d, i:e, A:this, o:a}) : vb(d.j.D, {m:d, i:e});
}
var yb = !1, zb = () => {
}, ub = a => {
  if (!globalThis.FinalizationRegistry) {
    return ub = b => b, a;
  }
  yb = new FinalizationRegistry(b => {
    console.warn(b.ba);
    b = b.h;
    --b.count.value;
    0 === b.count.value && (b.o ? b.A.F(b.o) : b.m.j.F(b.i));
  });
  ub = b => {
    var c = b.h;
    if (c.o) {
      var d = {h:c};
      c = Error(`Embind found a leaked C++ instance ${c.m.j.name} <${za(c.i)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
      "captureStackTrace" in Error && Error.captureStackTrace(c, xb);
      d.ba = c.stack.replace(/^Error: /, "");
      yb.register(b, d, b);
    }
    return b;
  };
  zb = b => {
    yb.unregister(b);
  };
  return ub(a);
}, Ab = [], Bb = a => {
  throw new S(a.h.m.j.name + " instance already deleted");
};
function Cb() {
}
function Db(a, b, c, d, e, f, g, k) {
  this.name = a;
  this.constructor = b;
  this.D = c;
  this.F = d;
  this.v = e;
  this.Y = f;
  this.K = g;
  this.X = k;
  this.ea = [];
}
var Eb = (a, b, c) => {
  for (; b !== c;) {
    if (!b.K) {
      throw new S(`Expected null or instance of ${c.name}, got an instance of ${b.name}`);
    }
    a = b.K(a);
    b = b.v;
  }
  return a;
};
function Fb(a, b) {
  if (b === null) {
    if (this.O) {
      throw new S(`null is not a valid ${this.name}`);
    }
    return 0;
  }
  if (!b.h) {
    throw new S(`Cannot pass "${Q(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new S(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  return Eb(b.h.i, b.h.m.j, this.j);
}
var Gb = [], U = [0, 1, , 1, null, 1, !0, 1, !1, 1], Hb = a => {
  switch(a) {
    case void 0:
      return 2;
    case null:
      return 4;
    case !0:
      return 6;
    case !1:
      return 8;
    default:
      let b = Gb.pop() || U.length;
      U[b] = a;
      U[b + 1] = 1;
      return b;
  }
};
function Ib(a, b) {
  if (b === null) {
    if (this.O) {
      throw new S(`null is not a valid ${this.name}`);
    }
    if (this.M) {
      var c = this.fa();
      a !== null && a.push(this.F, c);
      return c;
    }
    return 0;
  }
  if (!b || !b.h) {
    throw new S(`Cannot pass "${Q(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new S(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  if (!this.L && b.h.m.L) {
    throw new S(`Cannot convert argument of type ${b.h.A ? b.h.A.name : b.h.m.name} to parameter type ${this.name}`);
  }
  c = Eb(b.h.i, b.h.m.j, this.j);
  if (this.M) {
    if (void 0 === b.h.o) {
      throw new S("Passing raw pointer to smart pointer is illegal");
    }
    switch(this.ha) {
      case 0:
        if (b.h.A === this) {
          c = b.h.o;
        } else {
          throw new S(`Cannot convert argument of type ${b.h.A ? b.h.A.name : b.h.m.name} to parameter type ${this.name}`);
        }
        break;
      case 1:
        c = b.h.o;
        break;
      case 2:
        if (b.h.A === this) {
          c = b.h.o;
        } else {
          var d = b.clone();
          c = this.ga(c, Hb(() => d["delete"]()));
          a !== null && a.push(this.F, c);
        }
        break;
      default:
        throw new S("Unsupported sharing policy");
    }
  }
  return c;
}
function Jb(a) {
  return this.l(D[a >> 2]);
}
function Kb(a, b) {
  if (b === null) {
    if (this.O) {
      throw new S(`null is not a valid ${this.name}`);
    }
    return 0;
  }
  if (!b.h) {
    throw new S(`Cannot pass "${Q(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new S(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  if (b.h.m.L) {
    throw new S(`Cannot convert argument of type ${b.h.m.name} to parameter type ${this.name}`);
  }
  return Eb(b.h.i, b.h.m.j, this.j);
}
function Lb(a, b, c, d, e, f, g, k, h, n, m) {
  this.name = a;
  this.j = b;
  this.O = c;
  this.L = d;
  this.M = e;
  this.da = f;
  this.ha = g;
  this.T = k;
  this.fa = h;
  this.ga = n;
  this.F = m;
  e || b.v !== void 0 ? (this.u = Ib, e && (this.ia = !0)) : this.u = d ? Fb : Kb;
}
var Mb = (a, b) => Object.defineProperty(b, "name", {value:a}), Nb = [], V = a => {
  var b = Nb[a];
  b || (Nb[a] = b = Ob.get(a));
  l(Ob.get(a) == b, "table mirror is out of date");
  return b;
}, X = (a, b, c = !1) => {
  l(!c, "async bindings are only supported with JSPI");
  a = P(a);
  c = V(b);
  if (typeof c !== "function") {
    throw new S(`unknown function pointer with signature ${a}: ${b}`);
  }
  return c;
}, Pb = (a, b, c) => {
  if (void 0 === a[b].C) {
    var d = a[b];
    a[b] = function(...e) {
      if (!a[b].C[e.length]) {
        throw new S(`Function '${c}' called with an invalid number of arguments (${e.length}) - expects one of (${a[b].C})!`);
      }
      return a[b].C[e.length].apply(this, e);
    };
    a[b].C = [];
    a[b].C[d.G] = d;
  }
}, Qb = Object.hasOwn, Rb = (a, b) => {
  if (Qb(Module, a)) {
    throw new S(`Cannot register public name '${a}' twice`);
  }
  Module[a] = b;
  Module[a].G = void 0;
}, Sb = a => {
  l(typeof a === "string");
  a = a.replace(/[^a-zA-Z0-9_]/g, "$");
  var b = a.charCodeAt(0);
  return b >= 48 && b <= 57 ? `_${a}` : a;
}, Tb = (a, b) => {
  if (!Qb(Module, a)) {
    throw new tb("Replacing nonexistent public symbol");
  }
  Module[a] = b;
  Module[a].G = void 0;
};
class Ub extends Error {
}
var Wb = a => {
  a = Vb(a);
  var b = P(a);
  F(a);
  return b;
}, Xb = (a, b) => {
  function c(f) {
    e[f] || R[f] || (ob[f] ? ob[f].forEach(c) : (d.push(f), e[f] = !0));
  }
  var d = [], e = {};
  b.forEach(c);
  throw new Ub(`${a}: ` + d.map(Wb).join([", "]));
}, Y = (a, b, c) => {
  function d(k) {
    k = c(k);
    if (k.length !== a.length) {
      throw new tb("Mismatched type converter count");
    }
    for (var h = 0; h < a.length; ++h) {
      T(a[h], k[h]);
    }
  }
  a.forEach(k => ob[k] = b);
  var e = Array(b.length), f = [], g = 0;
  for (let [k, h] of b.entries()) {
    if (R[h]) {
      e[k] = R[h];
    } else {
      f.push(h);
      let n;
      (mb[n = h] ?? (mb[n] = [])).push(() => {
        e[k] = R[h];
        ++g;
        g === f.length && d(e);
      });
    }
  }
  0 === f.length && d(e);
};
function Yb(a, b, c, d, e) {
  (a < b || a > c) && e(`function ${d} called with ${a} arguments, expected ${b == c ? b : `${b} to ${c}`}`);
}
var Zb = a => {
  for (; a.length;) {
    var b = a.pop();
    a.pop()(b);
  }
}, $b = {ftfn0:function(a, b, c, d, e, f, g, k, h, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    k(arguments.length, h, n, a, b);
    var m = c(d);
    return f(m);
  };
}, ftfn1:function(a, b, c, d, e, f, g, k, h, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    h(arguments.length, n, m, a, b);
    var p = k(null, q);
    p = c(d, p);
    return f(p);
  };
}, ftfn2:function(a, b, c, d, e, f, g, k, h, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = k(null, p), v = h(null, r);
    t = c(d, t, v);
    return f(t);
  };
}, ftfn3:function(a, b, c, d, e, f, g, k, h, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var x = k(null, r), A = h(null, t), w = n(null, v);
    x = c(d, x, A, w);
    return f(x);
  };
}, ftfn4:function(a, b, c, d, e, f, g, k, h, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, x, A) {
    q(arguments.length, p, r, a, b);
    var w = k(null, t), B = h(null, v), J = n(null, x), N = m(null, A);
    w = c(d, w, B, J, N);
    return f(w);
  };
}, tffn0:function(a, b, c, d, e, f, g, k, h, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    k(arguments.length, h, n, a, b);
    var m = g(null, this);
    c(d, m);
  };
}, tffn1:function(a, b, c, d, e, f, g, k, h, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    h(arguments.length, n, m, a, b);
    var p = g(null, this), r = k(null, q);
    c(d, p, r);
  };
}, tffn2:function(a, b, c, d, e, f, g, k, h, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = g(null, this), v = k(null, p), x = h(null, r);
    c(d, t, v, x);
  };
}, tffn3:function(a, b, c, d, e, f, g, k, h, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var x = g(null, this), A = k(null, r), w = h(null, t), B = n(null, v);
    c(d, x, A, w, B);
  };
}, tffn4:function(a, b, c, d, e, f, g, k, h, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, x, A) {
    q(arguments.length, p, r, a, b);
    var w = g(null, this), B = k(null, t), J = h(null, v), N = n(null, x), W = m(null, A);
    c(d, w, B, J, N, W);
  };
}, tffn5:function(a, b, c, d, e, f, g, k, h, n, m, q, p, r, t) {
  if (arguments.length !== 15) {
    throw Error(a + "Expected 15 closure arguments " + arguments.length + " given.");
  }
  return function(v, x, A, w, B) {
    p(arguments.length, r, t, a, b);
    var J = g(null, this), N = k(null, v), W = h(null, x), Ta = n(null, A), Ua = m(null, w), Va = q(null, B);
    c(d, J, N, W, Ta, Ua, Va);
  };
}, ttfn0:function(a, b, c, d, e, f, g, k, h, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    k(arguments.length, h, n, a, b);
    var m = g(null, this);
    m = c(d, m);
    return f(m);
  };
}, ttfn1:function(a, b, c, d, e, f, g, k, h, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    h(arguments.length, n, m, a, b);
    var p = g(null, this), r = k(null, q);
    p = c(d, p, r);
    return f(p);
  };
}, ttfn2:function(a, b, c, d, e, f, g, k, h, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = g(null, this), v = k(null, p), x = h(null, r);
    t = c(d, t, v, x);
    return f(t);
  };
}, ttfn3:function(a, b, c, d, e, f, g, k, h, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var x = g(null, this), A = k(null, r), w = h(null, t), B = n(null, v);
    x = c(d, x, A, w, B);
    return f(x);
  };
}, ttfn4:function(a, b, c, d, e, f, g, k, h, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, x, A) {
    q(arguments.length, p, r, a, b);
    var w = g(null, this), B = k(null, t), J = h(null, v), N = n(null, x), W = m(null, A);
    w = c(d, w, B, J, N, W);
    return f(w);
  };
}, ttfn5:function(a, b, c, d, e, f, g, k, h, n, m, q, p, r, t) {
  if (arguments.length !== 15) {
    throw Error(a + "Expected 15 closure arguments " + arguments.length + " given.");
  }
  return function(v, x, A, w, B) {
    p(arguments.length, r, t, a, b);
    var J = g(null, this), N = k(null, v), W = h(null, x), Ta = n(null, A), Ua = m(null, w), Va = q(null, B);
    J = c(d, J, N, W, Ta, Ua, Va);
    return f(J);
  };
}};
function ac(a, b, c, d, e, f) {
  var g = b.length;
  if (g < 2) {
    throw new S("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
  }
  l(!f, "async bindings are only supported with JSPI");
  c = b[1] !== null && c !== null;
  var k;
  a: {
    for (k = 1; k < b.length; ++k) {
      if (b[k]?.ia) {
        k = !0;
        break a;
      }
    }
    k = !1;
  }
  a: {
    for (var h = 1; h < b.length; ++h) {
      if (b[h] !== null && b[h].ja) {
        var n = !0;
        break a;
      }
    }
    n = !1;
  }
  h = n && !f && !k;
  n && !h && (k = !0);
  n = !b[0].aa;
  var m = g - 2;
  var q = b.length - 2;
  for (var p = b.length - 1; p >= 2 && b[p].optional; --p) {
    q--;
  }
  p = b[0];
  var r = b[1];
  d = [a, nb, d, e, Zb, p.l.bind(p), r?.u.bind(r)];
  h && d.push(Wa, Sa);
  for (e = 2; e < g; ++e) {
    p = b[e], d.push(p.u.bind(p));
  }
  d.push(Yb, q, m);
  b = `${c ? "t" : "f"}${n ? "t" : "f"}${f ? "t" : "f"}${h ? "s" : k ? "d" : "n"}${m}`;
  f = $b[b];
  l(f, `Missing embind invoker for signature: ${b}`);
  b = f(...d);
  return Mb(a, b);
}
var bc = (a, b) => {
  for (var c = [], d = 0; d < a; d++) {
    c.push(D[b + d * 4 >> 2]);
  }
  return c;
}, cc = a => {
  a = a.trim();
  var b = a.indexOf("(");
  if (b === -1) {
    return a;
  }
  l(a.endsWith(")"), "Parentheses for argument names should match.");
  return a.slice(0, b);
}, dc = (a, b, c) => {
  if (!(a instanceof Object)) {
    throw new S(`${c} with invalid "this": ${a}`);
  }
  if (!(a instanceof b.j.constructor)) {
    throw new S(`${c} incompatible with "this" of type ${a.constructor.name}`);
  }
  if (!a.h.i) {
    throw new S(`cannot call emscripten binding method ${c} on deleted object`);
  }
  return Eb(a.h.i, a.h.m.j, b.j);
}, ec = [], fc = {name:"emscripten::val", l:a => {
  if (!a) {
    throw new S(`Cannot use deleted val. handle = ${a}`);
  }
  l(a === 2 || U[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`);
  var b = U[a];
  if (a > 9 && 0 === --U[a + 1]) {
    l(U[a] !== void 0, "decref for unallocated handle");
    var c = U[a];
    U[a] = void 0;
    var d = ec[a];
    d && (ec[a] = void 0, d(c));
    Gb.push(a);
  }
  return b;
}, u:(a, b) => Hb(b), B:Jb}, hc = (a, b, c) => {
  switch(b) {
    case 1:
      return c ? function(d) {
        return this.l(K[d]);
      } : function(d) {
        return this.l(L[d]);
      };
    case 2:
      return c ? function(d) {
        return this.l(Da[d >> 1]);
      } : function(d) {
        return this.l(M[d >> 1]);
      };
    case 4:
      return c ? function(d) {
        return this.l(Ea[d >> 2]);
      } : function(d) {
        return this.l(D[d >> 2]);
      };
    default:
      throw new TypeError(`invalid integer width (${b}): ${a}`);
  }
}, ic = a => {
  var b = R[a];
  if (void 0 === b) {
    throw a = `enum has unknown type ${Wb(a)}`, new S(a);
  }
  return b;
}, Fa, Ga, jc = (a, b) => {
  switch(b) {
    case 4:
      return function(c) {
        return this.l(Fa[c >> 2]);
      };
    case 8:
      return function(c) {
        return this.l(Ga[c >> 3]);
      };
    default:
      throw new TypeError(`invalid float width (${b}): ${a}`);
  }
}, kc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, lc = (a, b, c) => {
  l(a % 2 == 0, "pointer passed to UTF16ToString must be 2-byte aligned");
  a >>= 1;
  b = $a(M, a, Math.floor(b / 2), c);
  if (b - a > 16 && kc) {
    return kc.decode(M.subarray(a, b));
  }
  for (c = ""; a < b; ++a) {
    c += String.fromCharCode(M[a]);
  }
  return c;
}, mc = (a, b, c) => {
  l(a % 4 == 0, "pointer passed to UTF32ToString must be 2-byte aligned");
  var d = "";
  a >>= 2;
  for (var e = 0; !(e * 4 + 4 > b); e++) {
    var f = D[a + e];
    if (!f && !c) {
      break;
    }
    d += String.fromCodePoint(f);
  }
  return d;
}, nc = a => a.length * 2, oc = a => {
  for (var b = 0, c = 0; c < a.length; ++c) {
    a.codePointAt(c) > 65535 && c++, b += 4;
  }
  return b;
}, pc = (a, b, c = 2147483647) => {
  l(b % 2 == 0, "pointer passed to stringToUTF16 must be 2-byte aligned");
  l(typeof c === "number", "stringToUTF16 requires a third parameter that specifies the length of the output buffer");
  if (c < 2) {
    return 0;
  }
  c -= 2;
  var d = b;
  c = c < a.length * 2 ? Math.floor(c / 2) : a.length;
  for (var e = 0; e < c; ++e) {
    Da[b >> 1] = a.charCodeAt(e), b += 2;
  }
  Da[b >> 1] = 0;
  return b - d;
}, qc = (a, b, c = 2147483647) => {
  l(b % 4 == 0, "pointer passed to stringToUTF32 must be 4-byte aligned");
  l(typeof c === "number", "stringToUTF32 requires a third parameter that specifies the length of the output buffer");
  if (c < 4) {
    return 0;
  }
  var d = b;
  c = d + c - 4;
  for (var e = 0; e < a.length; ++e) {
    var f = a.codePointAt(e);
    f > 65535 && e++;
    Ea[b >> 2] = f;
    b += 4;
    if (b + 4 > c) {
      break;
    }
  }
  Ea[b >> 2] = 0;
  return b - d;
}, rc = [], sc = [null, [], []];
(() => {
  var a = Cb.prototype;
  Object.assign(a, {isAliasOf:function(c) {
    if (!(this instanceof Cb && c instanceof Cb)) {
      return !1;
    }
    var d = this.h.m.j, e = this.h.i;
    c.h = c.h;
    var f = c.h.m.j;
    for (c = c.h.i; d.v;) {
      e = d.K(e), d = d.v;
    }
    for (; f.v;) {
      c = f.K(c), f = f.v;
    }
    return d === f && e === c;
  }, clone:function() {
    this.h.i || Bb(this);
    if (this.h.J) {
      return this.h.count.value += 1, this;
    }
    var c = ub, d = Object, e = d.create, f = Object.getPrototypeOf(this), g = this.h;
    c = c(e.call(d, f, {h:{value:{count:g.count, I:g.I, J:g.J, i:g.i, m:g.m, o:g.o, A:g.A}}}));
    c.h.count.value += 1;
    c.h.I = !1;
    return c;
  }, ["delete"]() {
    this.h.i || Bb(this);
    if (this.h.I && !this.h.J) {
      throw new S("Object already scheduled for deletion");
    }
    zb(this);
    var c = this.h;
    --c.count.value;
    0 === c.count.value && (c.o ? c.A.F(c.o) : c.m.j.F(c.i));
    this.h.J || (this.h.o = void 0, this.h.i = void 0);
  }, isDeleted:function() {
    return !this.h.i;
  }, deleteLater:function() {
    this.h.i || Bb(this);
    if (this.h.I && !this.h.J) {
      throw new S("Object already scheduled for deletion");
    }
    Ab.push(this);
    this.h.I = !0;
    return this;
  }});
  var b = Symbol.dispose;
  b && (a[b] = a["delete"]);
})();
Object.assign(Lb.prototype, {Z(a) {
  this.T && (a = this.T(a));
  return a;
}, S(a) {
  this.F?.(a);
}, B:Jb, l:xb});
l(U.length === 10);
Module.print && (ma = Module.print);
Module.printErr && (u = Module.printErr);
Module.FS_createDataFile = Na;
Module.FS_createPreloadedFile = Na;
I("fetchSettings");
I("logReadFiles");
I("loadSplitModule");
I("onMalloc");
I("onRealloc");
I("onFree");
I("onSbrkGrow");
I("onCOSCacheHit");
I("onCOSCacheMiss");
I("onCOSStore");
I("GL_MAX_TEXTURE_IMAGE_UNITS");
I("SDL_canPlayWithWebAudio");
I("SDL_numSimultaneouslyQueuedBuffers");
I("freePreloadedMediaOnUse");
I("preinitializedWebGLContext");
I("keyboardListeningElement");
I("doNotCaptureKeyboard");
I("extraStackTrace");
I("preloadPlugins");
I("preMainLoop");
I("postMainLoop");
I("forcedAspectRatio");
I("mainScriptUrlOrBlob");
I("onFullScreen");
I("INITIAL_MEMORY");
I("wasmMemory");
I("wasmBinary");
l(typeof Module.memoryInitializerPrefixURL === "undefined", "Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead");
l(typeof Module.pthreadMainPrefixURL === "undefined", "Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead");
l(typeof Module.cdInitializerPrefixURL === "undefined", "Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead");
l(typeof Module.filePackagePrefixURL === "undefined", "Module.filePackagePrefixURL option was removed, use Module.locateFile instead");
l(typeof Module.read === "undefined", "Module.read option was removed");
l(typeof Module.readAsync === "undefined", "Module.readAsync option was removed (modify readAsync in JS)");
l(typeof Module.readBinary === "undefined", "Module.readBinary option was removed (modify readBinary in JS)");
l(typeof Module.setWindowTitle === "undefined", "Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)");
l(typeof Module.TOTAL_MEMORY === "undefined", "Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY");
l(typeof Module.ENVIRONMENT === "undefined", "Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)");
l(typeof Module.STACK_SIZE === "undefined", "STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time");
l(typeof Module.wasmMemory === "undefined", "Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally");
l(typeof Module.INITIAL_MEMORY === "undefined", "Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically");
var tc = Module.preInit;
if (tc) {
  for (typeof tc === "function" && (Module.preInit = tc = [tc]); tc.length > 0;) {
    tc.shift()();
  }
}
ta("preInit");
"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 getTempRet0 zeroMemory exitJS withStackSave strError inetPton4 inetNtop4 inetPton6 inetNtop6 runMainThreadEmAsm jstoi_q getExecutableName autoResumeAudioContext getDynCaller dynCall handleException keepRuntimeAlive runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asyncLoad asmjsMangle mmapAlloc HandleAllocator getUniqueRunDependency addRunDependency removeRunDependency addOnInit addOnPostCtor addOnPreMain addOnExit STACK_SIZE POINTER_SIZE ASSERTIONS ccall cwrap convertJsFunctionToWasm getEmptyTableSlot updateTableMap getFunctionAddress removeFunction setValue getValue intArrayFromString intArrayToString stringToAscii stringToNewUTF8 stringToUTF8OnStack writeArrayToMemory registerKeyEventCallback maybeCStringToJsString findEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback callCanvasResizedCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox currentFullscreenStrategy softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace getCallstack convertPCtoSourceLocation getEnvStrings checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags initRandomFill randomFill safeSetTimeout safeClearTimeout setImmediateWrapped safeRequestAnimationFrame clearImmediateWrapped registerPostMainLoop registerPreMainLoop getPromise makePromise addPromise idsToPromises makePromiseCallback incrementUncaughtExceptionCount decrementUncaughtExceptionCount Browser_asyncPrepareDataCounter isLeapYear ydayFromDate arraySum addDays getSocketFromFD getSocketAddress heapObjectForWebGLType toTypedArrayIndex webgl_enable_ANGLE_instanced_arrays webgl_enable_OES_vertex_array_object webgl_enable_WEBGL_draw_buffers webgl_enable_WEBGL_multi_draw webgl_enable_EXT_polygon_offset_clamp webgl_enable_EXT_clip_control webgl_enable_WEBGL_polygon_mode emscriptenWebGLGet computeUnpackAlignedImageSize colorChannelsInGlTextureFormat emscriptenWebGLGetTexPixelData emscriptenWebGLGetUniform webglGetProgramUniformLocation webglGetUniformLocation webglPrepareUniformLocationsBeforeFirstUse webglGetLeftBracePos emscriptenWebGLGetVertexAttrib __glGetActiveAttribOrUniform writeGLArray registerWebGlEventCallback runAndAbortIfError writeStringToMemory writeAsciiToMemory allocateUTF8 allocateUTF8OnStack demangle stackTrace getNativeTypeSize getInheritedInstanceCount getLiveInheritedInstances getFunctionArgsName PureVirtualError createJsInvoker registerInheritedInstance unregisterInheritedInstance installIndexedIterator setDelayFunction count_emval_handles getStringOrSymbol emval_returnValue emval_lookupTypes emval_addMethodCaller isCppExceptionObject".split(" ").forEach(function(a) {
  ua(a);
});
"run out err callMain abort wasmExports writeStackCookie checkStackCookie INT53_MAX INT53_MIN bigintToI53Checked HEAP8 HEAPU8 HEAP16 HEAPU16 HEAP32 HEAPU32 HEAPF32 HEAPF64 HEAP64 HEAPU64 stackSave stackRestore stackAlloc setTempRet0 createNamedFunction ptrToString getHeapMax growMemory ENV ERRNO_CODES warnOnce readEmAsmArgsArray readEmAsmArgs runEmAsmFunction getWasmTableEntry alignMemory wasmTable wasmMemory noExitRuntime addOnPreRun addOnPostRun STACK_ALIGN freeTableIndexes functionsInTableMap addFunction PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array stringToUTF8 lengthBytesUTF8 AsciiToString UTF16Decoder UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 JSEvents specialHTMLTargets findCanvasEventTarget restoreOldWindowedStyle UNWIND_CACHE ExitStatus flush_NO_FILESYSTEM emSetImmediate emClearImmediate promiseMap uncaughtExceptionCount exceptionLast exceptionCaught ExceptionInfo findMatchingCatch getExceptionMessageCommon incrementExceptionRefcount decrementExceptionRefcount getExceptionMessage Browser requestFullscreen setCanvasSize createContext wget MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE SYSCALLS tempFixedLengthArray miniTempWebGLFloatBuffers miniTempWebGLIntBuffers GL AL GLUT EGL GLEW IDBStore SDL SDL_gfx print printErr jstoi_s InternalError BindingError throwInternalError throwBindingError registeredTypes awaitingDependencies typeDependencies tupleRegistrations structRegistrations sharedRegisterType whenDependentTypesAreResolved getTypeName getFunctionName heap32VectorToArray requireRegisteredType usesDestructorStack argsUseStackAlloc checkArgCount getEnumValueType getRequiredArgCount UnboundTypeError invokerFunctions EmValType EmValOptionalType throwUnboundTypeError ensureOverloadTable exposePublicSymbol replacePublicSymbol embindRepr registeredInstances getBasestPointer getInheritedInstance registeredPointers registerType integerReadValueFromPointer enumReadValueFromPointer floatReadValueFromPointer assertIntegerRange readPointer runDestructors craftInvokerFunction embind__requireFunction genericPointerToWireType constNoSmartPtrRawPointerToWireType nonConstNoSmartPtrRawPointerToWireType init_RegisteredPointer RegisteredPointer RegisteredPointer_fromWireType runDestructor releaseClassHandle finalizationRegistry detachFinalizer attachFinalizer makeClassHandle init_ClassHandle ClassHandle throwInstanceAlreadyDeleted deletionQueue flushPendingDeletes delayFunction RegisteredClass shallowCopyInternalPointer downcastPointer upcastPointer validateThis makeLegalFunctionName emval_freelist emval_exception_decrefs emval_handles emval_symbols Emval emval_methodCallers emval_invokerFunctions".split(" ").forEach(ua);
var uc = {100032:() => {
  Module.pavedata.type = Module["pavedata.type"];
  delete Module["pavedata.type"];
  Module.pavedata.direction = Module["pavedata.direction"];
  delete Module["pavedata.direction"];
  Module.LEsystem.resulttype = Module["LEsystem.resulttype"];
  delete Module["LEsystem.resulttype"];
}}, F = H("_free"), vc = H("_malloc"), Vb = H("___getTypeName"), wa = H("_emscripten_stack_get_end"), Z = H("_setThrew"), gb = H("__emscripten_tempret_set"), wc = H("_emscripten_stack_init"), G = H("__emscripten_stack_restore"), pa = H("__emscripten_stack_alloc"), C = H("_emscripten_stack_get_current"), xc = H("___cxa_increment_exception_refcount"), qa = H("___get_exception_message"), hb = H("___cxa_can_catch"), yc = H("___cxa_get_exception_ptr"), Ca = H("wasmMemory"), Ob = H("wasmTable"), Nc = {__assert_fail:(a, 
b, c, d) => y(`Assertion failed: ${E(a)}, at: ` + [b ? E(b) : "unknown filename", c, d ? E(d) : "unknown function"]), __cxa_begin_catch:a => {
  var b = new cb(a);
  K[b.i + 12] == 0 && (K[b.i + 12] = 1, eb--);
  K[b.i + 13] = 0;
  db.push(b);
  return yc(a);
}, __cxa_find_matching_catch_2:() => ib([]), __cxa_find_matching_catch_3:a => ib([a]), __cxa_throw:(a, b, c) => {
  (new cb(a)).init(b, c);
  xc(a);
  a = fb = new oa(a);
  eb++;
  throw a;
}, __resumeException:a => {
  a = fb ??= new oa(a);
  throw a;
}, _abort_js:() => y("native code called abort()"), _embind_register_bigint:(a, b, c, d, e) => {
  b = P(b);
  var f = d === 0n, g = k => k;
  if (f) {
    let k = c * 8;
    g = h => BigInt.asUintN(k, h);
    e = g(e);
  }
  T(a, {name:b, l:g, u:(k, h) => {
    if (typeof h === "number") {
      h = BigInt(h);
    } else if (typeof h !== "bigint") {
      throw new TypeError(`Cannot convert "${Q(h)}" to ${b}`);
    }
    kb(b, h, d, e);
    return h;
  }, B:lb(b, c, !f)});
}, _embind_register_bool:(a, b, c, d) => {
  b = P(b);
  T(a, {name:b, l:function(e) {
    return !!e;
  }, u:function(e, f) {
    return f ? c : d;
  }, B:function(e) {
    return this.l(L[e]);
  }});
}, _embind_register_class:(a, b, c, d, e, f, g, k, h, n, m, q, p) => {
  m = P(m);
  f = X(e, f);
  k &&= X(g, k);
  n &&= X(h, n);
  p = X(q, p);
  var r = Sb(m);
  Rb(r, function() {
    Xb(`Cannot construct ${m} due to unbound types`, [d]);
  });
  Y([a, b, c], d ? [d] : [], t => {
    t = t[0];
    if (d) {
      var v = t.j;
      var x = v.D;
    } else {
      x = Cb.prototype;
    }
    t = Mb(m, function(...J) {
      if (Object.getPrototypeOf(this) !== A) {
        throw new S(`Use 'new' to construct ${m}`);
      }
      if (void 0 === w.H) {
        throw new S(`${m} has no accessible constructor`);
      }
      var N = w.H[J.length];
      if (void 0 === N) {
        throw new S(`Tried to invoke ctor of ${m} with invalid number of parameters (${J.length}) - expected (${Object.keys(w.H).toString()}) parameters instead!`);
      }
      return N.apply(this, J);
    });
    var A = Object.create(x, {constructor:{value:t}});
    t.prototype = A;
    var w = new Db(m, t, A, p, v, f, k, n);
    if (w.v) {
      var B;
      (B = w.v).R ?? (B.R = []);
      w.v.R.push(w);
    }
    v = new Lb(m, w, !0, !1, !1);
    B = new Lb(m + "*", w, !1, !1, !1);
    x = new Lb(m + " const*", w, !1, !0, !1);
    wb[a] = {pointerType:B, W:x};
    Tb(r, t);
    return [v, B, x];
  });
}, _embind_register_class_constructor:(a, b, c, d, e, f) => {
  l(b > 0);
  var g = bc(b, c);
  e = X(d, e);
  Y([], [a], k => {
    k = k[0];
    var h = `constructor ${k.name}`;
    void 0 === k.j.H && (k.j.H = []);
    if (void 0 !== k.j.H[b - 1]) {
      throw new S(`Cannot register multiple constructors with identical number of parameters (${b - 1}) for class '${k.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
    }
    k.j.H[b - 1] = () => {
      Xb(`Cannot construct ${k.name} due to unbound types`, g);
    };
    Y([], g, n => {
      n.splice(1, 0, null);
      k.j.H[b - 1] = ac(h, n, null, e, f);
      return [];
    });
    return [];
  });
}, _embind_register_class_function:(a, b, c, d, e, f, g, k, h) => {
  var n = bc(c, d);
  b = P(b);
  b = cc(b);
  f = X(e, f, h);
  Y([], [a], m => {
    function q() {
      Xb(`Cannot call ${p} due to unbound types`, n);
    }
    m = m[0];
    var p = `${m.name}.${b}`;
    b.startsWith("@@") && (b = Symbol[b.substring(2)]);
    k && m.j.ea.push(b);
    var r = m.j.D, t = r[b];
    void 0 === t || void 0 === t.C && t.className !== m.name && t.G === c - 2 ? (q.G = c - 2, q.className = m.name, r[b] = q) : (Pb(r, b, p), r[b].C[c - 2] = q);
    Y([], n, v => {
      v = ac(p, v, m, f, g, h);
      void 0 === r[b].C ? (v.G = c - 2, r[b] = v) : r[b].C[c - 2] = v;
      return [];
    });
    return [];
  });
}, _embind_register_class_property:(a, b, c, d, e, f, g, k, h, n) => {
  b = P(b);
  e = X(d, e);
  Y([], [a], m => {
    m = m[0];
    var q = `${m.name}.${b}`, p = {get() {
      Xb(`Cannot access ${q} due to unbound types`, [c, g]);
    }, enumerable:!0, configurable:!0};
    p.set = h ? () => Xb(`Cannot access ${q} due to unbound types`, [c, g]) : () => {
      throw new S(q + " is a read-only property");
    };
    Object.defineProperty(m.j.D, b, p);
    Y([], h ? [c, g] : [c], r => {
      var t = r[0], v = {get() {
        var A = dc(this, m, q + " getter");
        return t.l(e(f, A));
      }, enumerable:!0};
      if (h) {
        h = X(k, h);
        var x = r[1];
        v.set = function(A) {
          var w = dc(this, m, q + " setter"), B = [];
          h(n, w, x.u(B, A));
          Zb(B);
        };
      }
      Object.defineProperty(m.j.D, b, v);
      return [];
    });
    return [];
  });
}, _embind_register_emval:a => T(a, fc), _embind_register_enum:(a, b, c, d, e) => {
  b = P(b);
  e = e ? e === 1 ? "number" : "string" : "object";
  switch(e) {
    case "object":
      function g() {
      }g.values = {};
      T(a, {name:b, constructor:g, valueType:e, l:function(k) {
        return this.constructor.values[k];
      }, u:(k, h) => h.value, B:hc(b, c, d)});
      Rb(b, g);
      break;
    case "number":
      var f = {};
      T(a, {name:b, P:f, valueType:e, l:k => k, u:(k, h) => h, B:hc(b, c, d)});
      Rb(b, f);
      delete Module[b].G;
      break;
    case "string":
      f = {}, T(a, {name:b, V:{}, U:{}, P:f, valueType:e, l:function(k) {
        return this.U[k];
      }, u:function(k, h) {
        return this.V[h];
      }, B:hc(b, c, d)}), Rb(b, f), delete Module[b].G;
  }
}, _embind_register_enum_value:(a, b, c) => {
  var d = ic(a);
  b = P(b);
  switch(d.valueType) {
    case "object":
      a = d.constructor;
      d = Object.create(d.constructor.prototype, {value:{value:c}, constructor:{value:Mb(`${d.name}_${b}`, function() {
      })}});
      a.values[c] = d;
      a[b] = d;
      break;
    case "number":
      d.P[b] = c;
      break;
    case "string":
      d.V[b] = c, d.U[c] = b, d.P[b] = b;
  }
}, _embind_register_float:(a, b, c) => {
  b = P(b);
  T(a, {name:b, l:d => d, u:(d, e) => {
    if (typeof e !== "number" && typeof e !== "boolean") {
      throw new TypeError(`Cannot convert ${Q(e)} to ${b}`);
    }
    return e;
  }, B:jc(b, c)});
}, _embind_register_integer:(a, b, c, d, e) => {
  b = P(b);
  var f = k => k;
  if (d === 0) {
    var g = 32 - 8 * c;
    f = k => k << g >>> g;
    e = f(e);
  }
  T(a, {name:b, l:f, u:(k, h) => {
    if (typeof h !== "number" && typeof h !== "boolean") {
      throw new TypeError(`Cannot convert "${Q(h)}" to ${b}`);
    }
    kb(b, h, d, e);
    return h;
  }, B:lb(b, c, d !== 0)});
}, _embind_register_memory_view:(a, b, c) => {
  function d(f) {
    return new e(K.buffer, D[f + 4 >> 2], D[f >> 2]);
  }
  var e = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, Uint8ClampedArray, BigInt64Array, BigUint64Array][b];
  c = P(c);
  T(a, {name:c, l:d, B:d}, {$:!0});
}, _embind_register_std_string:(a, b) => {
  b = P(b);
  T(a, {name:b, l(c) {
    var d = E(c + 4, D[c >> 2], !0);
    F(c);
    return d;
  }, u(c, d) {
    d instanceof ArrayBuffer && (d = new Uint8Array(d));
    var e = typeof d === "string";
    if (!(e || ArrayBuffer.isView(d) && d.BYTES_PER_ELEMENT == 1)) {
      throw new S("Cannot pass non-string to std::string");
    }
    if (e) {
      for (var f = c = 0; f < d.length; ++f) {
        var g = d.codePointAt(f);
        g <= 127 ? c++ : g <= 2047 ? c += 2 : g <= 65535 ? c += 3 : (c += 4, f++);
      }
    } else {
      c = d.length;
    }
    g = c;
    c = vc(4 + g + 1);
    f = c + 4;
    D[c >> 2] = g;
    if (e) {
      if (g += 1, l(typeof g === "number", "stringToUTF8 requires a third parameter that specifies the length of the output buffer"), e = f, f = L, l(typeof d === "string", `stringToUTF8Array expects a string (got ${typeof d})`), g > 0) {
        g = e + g - 1;
        for (var k = 0; k < d.length; ++k) {
          var h = d.codePointAt(k);
          if (h <= 127) {
            if (e >= g) {
              break;
            }
            f[e++] = h;
          } else if (h <= 2047) {
            if (e + 1 >= g) {
              break;
            }
            f[e++] = 192 | h >> 6;
            f[e++] = 128 | h & 63;
          } else if (h <= 65535) {
            if (e + 2 >= g) {
              break;
            }
            f[e++] = 224 | h >> 12;
            f[e++] = 128 | h >> 6 & 63;
            f[e++] = 128 | h & 63;
          } else {
            if (e + 3 >= g) {
              break;
            }
            h > 1114111 && Ya(`Invalid Unicode code point ${za(h)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`);
            f[e++] = 240 | h >> 18;
            f[e++] = 128 | h >> 12 & 63;
            f[e++] = 128 | h >> 6 & 63;
            f[e++] = 128 | h & 63;
            k++;
          }
        }
        f[e] = 0;
      }
    } else {
      L.set(d, f);
    }
    return c;
  }, B:Jb});
}, _embind_register_std_wstring:(a, b, c) => {
  c = P(c);
  if (b === 2) {
    var d = lc;
    var e = pc;
    var f = nc;
  } else {
    l(b === 4, "only 2-byte and 4-byte strings are currently supported"), d = mc, e = qc, f = oc;
  }
  T(a, {name:c, l:g => {
    var k = d(g + 4, D[g >> 2] * b, !0);
    F(g);
    return k;
  }, u:(g, k) => {
    if (typeof k !== "string") {
      throw new S(`Cannot pass non-string to C++ string type ${c}`);
    }
    g = f(k);
    var h = vc(4 + g + b);
    D[h >> 2] = g / b;
    e(k, h + 4, g + b);
    return h;
  }, B:Jb});
}, _embind_register_void:(a, b) => {
  b = P(b);
  T(a, {aa:!0, name:b, l:() => {
  }, u:() => {
  }});
}, emscripten_asm_const_int:(a, b, c) => {
  l(Array.isArray(rc));
  l(c % 16 == 0);
  rc.length = 0;
  for (var d; d = L[b++];) {
    var e = String.fromCharCode(d), f = ["d", "f", "i", "p"];
    f.push("j");
    l(f.includes(e), `Invalid character ${d}("${e}") in readEmAsmArgs! Use only [${f}], and do not specify "v" for void return argument.`);
    e = d != 105;
    e &= d != 112;
    c += e && c % 8 ? 4 : 0;
    rc.push(d == 112 ? D[c >> 2] : d == 106 ? Ha[c >> 3] : d == 105 ? Ea[c >> 2] : Ga[c >> 3]);
    c += e ? 8 : 4;
  }
  l(Qb(uc, a), `No EM_ASM constant found at address ${a}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`);
  return uc[a](...rc);
}, emscripten_resize_heap:a => {
  var b = L.length;
  a >>>= 0;
  l(a > b);
  if (a > 2147483648) {
    return u(`Cannot enlarge memory, requested ${a} bytes, but the limit is 2147483648 bytes!`), !1;
  }
  for (var c = 1; c <= 4; c *= 2) {
    var d = b * (1 + 0.2 / c);
    d = Math.min(d, a + 100663296);
    var e = Math, f = e.min;
    d = Math.max(a, d);
    l(65536, "alignment argument is required");
    e = f.call(e, 2147483648, Math.ceil(d / 65536) * 65536);
    a: {
      f = e;
      d = Ca.buffer.byteLength;
      try {
        Ca.grow((f - d + 65535) / 65536 | 0);
        Ba();
        var g = 1;
        break a;
      } catch (k) {
        u(`growMemory: Attempted to grow heap from ${d} bytes to ${f} bytes, but got error: ${k}`);
      }
      g = void 0;
    }
    if (g) {
      return !0;
    }
  }
  u(`Failed to grow the heap from ${b} bytes to ${e} bytes, not enough memory!`);
  return !1;
}, fd_close:() => {
  y("fd_close called without SYSCALLS_REQUIRE_FILESYSTEM");
}, fd_seek:function() {
  return 70;
}, fd_write:(a, b, c, d) => {
  for (var e = 0, f = 0; f < c; f++) {
    var g = D[b >> 2], k = D[b + 4 >> 2];
    b += 8;
    for (var h = 0; h < k; h++) {
      var n = a, m = L[g + h], q = sc[n];
      l(q);
      m && m !== 10 ? q.push(m) : ((n === 1 ? ma : u)(ab(q)), q.length = 0);
    }
    e += k;
  }
  D[d >> 2] = e;
  return 0;
}, invoke_dd:zc, invoke_di:Ac, invoke_diii:Bc, invoke_diiid:Cc, invoke_diiiii:Dc, invoke_ii:Ec, invoke_iii:Fc, invoke_iiii:Gc, invoke_iiiii:Hc, invoke_v:Ic, invoke_vi:Jc, invoke_vii:Kc, invoke_viii:Lc, invoke_viiii:Mc};
function Fc(a, b, c) {
  var d = C();
  try {
    return V(a)(b, c);
  } catch (e) {
    G(d);
    if (!(e instanceof z)) {
      throw e;
    }
    Z(1, 0);
  }
}
function Kc(a, b, c) {
  var d = C();
  try {
    V(a)(b, c);
  } catch (e) {
    G(d);
    if (!(e instanceof z)) {
      throw e;
    }
    Z(1, 0);
  }
}
function Hc(a, b, c, d, e) {
  var f = C();
  try {
    return V(a)(b, c, d, e);
  } catch (g) {
    G(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Ac(a, b) {
  var c = C();
  try {
    return V(a)(b);
  } catch (d) {
    G(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Lc(a, b, c, d) {
  var e = C();
  try {
    V(a)(b, c, d);
  } catch (f) {
    G(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function Jc(a, b) {
  var c = C();
  try {
    V(a)(b);
  } catch (d) {
    G(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function zc(a, b) {
  var c = C();
  try {
    return V(a)(b);
  } catch (d) {
    G(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Mc(a, b, c, d, e) {
  var f = C();
  try {
    V(a)(b, c, d, e);
  } catch (g) {
    G(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Ec(a, b) {
  var c = C();
  try {
    return V(a)(b);
  } catch (d) {
    G(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Gc(a, b, c, d) {
  var e = C();
  try {
    return V(a)(b, c, d);
  } catch (f) {
    G(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function Cc(a, b, c, d, e) {
  var f = C();
  try {
    return V(a)(b, c, d, e);
  } catch (g) {
    G(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Dc(a, b, c, d, e, f) {
  var g = C();
  try {
    return V(a)(b, c, d, e, f);
  } catch (k) {
    G(g);
    if (!(k instanceof z)) {
      throw k;
    }
    Z(1, 0);
  }
}
function Bc(a, b, c, d) {
  var e = C();
  try {
    return V(a)(b, c, d);
  } catch (f) {
    G(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function Ic(a) {
  var b = C();
  try {
    V(a)();
  } catch (c) {
    G(b);
    if (!(c instanceof z)) {
      throw c;
    }
    Z(1, 0);
  }
}
var Oc, Pc;
Pc = await (async function() {
  function a(f) {
    f = Pc = f.exports;
    l(typeof f.free !== "undefined", "missing Wasm export: free");
    l(typeof f.malloc !== "undefined", "missing Wasm export: malloc");
    l(typeof f.__getTypeName !== "undefined", "missing Wasm export: __getTypeName");
    l(typeof f.fflush !== "undefined", "missing Wasm export: fflush");
    l(typeof f.emscripten_stack_get_end !== "undefined", "missing Wasm export: emscripten_stack_get_end");
    l(typeof f.emscripten_stack_get_base !== "undefined", "missing Wasm export: emscripten_stack_get_base");
    l(typeof f.setThrew !== "undefined", "missing Wasm export: setThrew");
    l(typeof f._emscripten_tempret_set !== "undefined", "missing Wasm export: _emscripten_tempret_set");
    l(typeof f.emscripten_stack_init !== "undefined", "missing Wasm export: emscripten_stack_init");
    l(typeof f.emscripten_stack_get_free !== "undefined", "missing Wasm export: emscripten_stack_get_free");
    l(typeof f._emscripten_stack_restore !== "undefined", "missing Wasm export: _emscripten_stack_restore");
    l(typeof f._emscripten_stack_alloc !== "undefined", "missing Wasm export: _emscripten_stack_alloc");
    l(typeof f.emscripten_stack_get_current !== "undefined", "missing Wasm export: emscripten_stack_get_current");
    l(typeof f.__cxa_increment_exception_refcount !== "undefined", "missing Wasm export: __cxa_increment_exception_refcount");
    l(typeof f.__cxa_decrement_exception_refcount !== "undefined", "missing Wasm export: __cxa_decrement_exception_refcount");
    l(typeof f.__get_exception_message !== "undefined", "missing Wasm export: __get_exception_message");
    l(typeof f.__cxa_can_catch !== "undefined", "missing Wasm export: __cxa_can_catch");
    l(typeof f.__cxa_get_exception_ptr !== "undefined", "missing Wasm export: __cxa_get_exception_ptr");
    l(typeof f.memory !== "undefined", "missing Wasm export: memory");
    l(typeof f.__indirect_function_table !== "undefined", "missing Wasm export: __indirect_function_table");
    F = O("free", f.free, 1);
    vc = O("malloc", f.malloc, 1);
    Vb = O("__getTypeName", f.__getTypeName, 1);
    O("fflush", f.fflush, 1);
    wa = f.emscripten_stack_get_end;
    Z = O("setThrew", f.setThrew, 2);
    gb = O("_emscripten_tempret_set", f._emscripten_tempret_set, 1);
    wc = f.emscripten_stack_init;
    G = f._emscripten_stack_restore;
    pa = f._emscripten_stack_alloc;
    C = f.emscripten_stack_get_current;
    xc = O("__cxa_increment_exception_refcount", f.__cxa_increment_exception_refcount, 1);
    O("__cxa_decrement_exception_refcount", f.__cxa_decrement_exception_refcount, 1);
    qa = O("__get_exception_message", f.__get_exception_message, 3);
    hb = O("__cxa_can_catch", f.__cxa_can_catch, 3);
    yc = O("__cxa_get_exception_ptr", f.__cxa_get_exception_ptr, 1);
    Ca = f.memory;
    Ob = f.__indirect_function_table;
    Ba();
    return Pc;
  }
  var b = Module, c = {env:Nc, wasi_snapshot_preview1:Nc}, d = Module.instantiateWasm;
  if (d) {
    return new Promise(f => {
      try {
        d(c, g => {
          f(a(g));
        });
      } catch (g) {
        throw u(`Module.instantiateWasm callback failed with error: ${g}`), g;
      }
    });
  }
  Oa ??= Module.locateFile ? Module.locateFile ? Module.locateFile("openpave.wasm", ha) : ha + "openpave.wasm" : (new URL("openpave.wasm", import.meta.url)).href;
  var e = await Ra(c);
  l(Module === b, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?");
  b = null;
  return a(e.instance);
}());
await (async function() {
  l(!Oc);
  Oc = !0;
  wc();
  va();
  Ja();
  var a = Module.setStatus;
  a && (a("Running..."), await new Promise(b => setTimeout(b, 1)), setTimeout(a, 1, ""));
  na || (l(!Aa), Aa = !0, ya(), Pc.__wasm_call_ctors(), ya(), Module.onRuntimeInitialized?.(), ta("onRuntimeInitialized"), l(!Module._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), La());
}());
for (let a of Object.keys(Module)) {
  a in moduleArg || Object.defineProperty(moduleArg, a, {configurable:!0, get() {
    y(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
  }});
}



  return Module;
}

// Export using a UMD style export, or ES6 exports if selected
export default OP;

