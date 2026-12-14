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
  a || w("Assertion failed" + (b ? ": " + b : ""));
}
var la = a => a.startsWith("file://");
class z extends Error {
}
class oa extends z {
  constructor(a) {
    super(a);
    var b = this.N = a;
    a = A();
    var c = pa(4), d = pa(4);
    qa(b, c, d);
    b = B[c >> 2];
    d = B[d >> 2];
    c = C(b);
    ra(b);
    if (d) {
      var e = C(d);
      ra(d);
    }
    D(a);
    [this.name, this.message] = [c, e];
  }
}
var sa = new Int16Array(1), ta = new Int8Array(sa.buffer);
sa[0] = 25459;
ta[0] === 115 && ta[1] === 99 || w("Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)");
function ua(a) {
  var b = Module[a], c = `Attempt to modify \`Module.${a}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`;
  Array.isArray(b) && (b = new Proxy(b, {set() {
    w(c);
    return !1;
  }, defineProperty() {
    w(c);
    return !1;
  }, deleteProperty() {
    w(c);
    return !1;
  }}));
  Object.defineProperty(Module, a, {configurable:!0, get() {
    return b;
  }, set() {
    w(c);
  }});
}
function E(a) {
  return () => l(!1, `call to '${a}' via reference taken before Wasm module initialization`);
}
function H(a) {
  Object.getOwnPropertyDescriptor(Module, a) && w(`\`Module.${a}\` was supplied but \`${a}\` not included in INCOMING_MODULE_JS_API`);
}
function va(a) {
  Object.getOwnPropertyDescriptor(Module, a) || Object.defineProperty(Module, a, {configurable:!0, get() {
    var b = `'${a}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;
    a !== "FS_createPath" && a !== "FS_createDataFile" && a !== "FS_createPreloadedFile" && a !== "FS_preloadFile" && a !== "FS_unlink" && a !== "addRunDependency" && a !== "FS_createLazyFile" && a !== "FS_createDevice" && a !== "removeRunDependency" || (b += ". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you");
    w(b);
  }});
}
function wa() {
  var a = xa();
  l((a & 3) == 0);
  a == 0 && (a += 4);
  B[a >> 2] = 34821223;
  B[a + 4 >> 2] = 2310721022;
  B[0] = 1668509029;
}
function ya(a) {
  return "0x" + (a >>> 0).toString(16).padStart(8, "0");
}
function za() {
  if (!na) {
    var a = xa();
    a == 0 && (a += 4);
    var b = B[a >> 2], c = B[a + 4 >> 2];
    b == 34821223 && c == 2310721022 || w(`Stack overflow! Stack cookie has been overwritten at ${Aa(a)}, expected hex dwords ${ya(2310721022)} and ${ya(34821223)}, but received ${ya(c)} ${ya(b)}`);
    B[0] != 1668509029 && w("Runtime error: The application has corrupted its heap memory area (address zero)!");
  }
}
var Ba = !1;
function Ca() {
  if (!I?.buffer?.resizable) {
    var a = Da.buffer;
    I = new Int8Array(a);
    Ea = new Int16Array(a);
    J = new Uint8Array(a);
    Fa = new Uint16Array(a);
    Ga = new Int32Array(a);
    B = new Uint32Array(a);
    Ha = new Float32Array(a);
    Ia = new Float64Array(a);
    Ja = new BigInt64Array(a);
    Ka = new BigUint64Array(a);
  }
}
l(globalThis.Int32Array && globalThis.Float64Array && Int32Array.prototype.subarray && Int32Array.prototype.set, "JS engine does not provide full typed array support");
function La() {
  var a = Module.preRun;
  a && (typeof a === "function" && (a = [a]), Ma.push(...a));
  ua("preRun");
  for (a = Ma; a.length > 0;) {
    a.shift()(Module);
  }
}
function Na() {
  za();
  var a = Module.postRun;
  a && (typeof a === "function" && (a = [a]), Oa.push(...a));
  ua("postRun");
  for (a = Oa; a.length > 0;) {
    a.shift()(Module);
  }
}
function w(a) {
  Module.onAbort?.(a);
  a = `Aborted(${a})`;
  u(a);
  na = !0;
  throw new WebAssembly.RuntimeError(a);
}
function Pa() {
  w("Filesystem support (FS) was not included. The problem is that you are using files from JS, but files were not used from C/C++, so filesystem support was not auto-included. You can force-include filesystem support with -sFORCE_FILESYSTEM");
}
function L(a, b, c) {
  l(b);
  return (...d) => {
    l(Ba, `native function \`${a}\` called before runtime initialization`);
    l(d.length <= c, `native function \`${a}\` called with ${d.length} args but expects ${c}`);
    return b(...d);
  };
}
var Qa;
async function Ra(a) {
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
async function Sa(a, b) {
  try {
    var c = await Ra(a);
    return await WebAssembly.instantiate(c, b);
  } catch (d) {
    u(`failed to asynchronously prepare wasm: ${d}`), la(a) && u(`warning: Loading from a file URI (${a}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`), w(d);
  }
}
async function Ta(a) {
  var b = Qa;
  if (!ca) {
    try {
      var c = fetch(b, {credentials:"same-origin"});
      return await WebAssembly.instantiateStreaming(c, a);
    } catch (d) {
      u(`wasm streaming compile failed: ${d}`), u("falling back to ArrayBuffer instantiation");
    }
  }
  return Sa(b, a);
}
var Ga, I, B, Oa = [], Ma = [];
function Aa(a) {
  l(typeof a === "number", `ptrToString expects a number, got ${typeof a}`);
  return "0x" + (a >>> 0).toString(16).padStart(8, "0");
}
var Ua = a => D(a), Va = () => A(), $a = a => {
  Za ||= {};
  Za[a] || (Za[a] = 1, ca && (a = "warning: " + a), u(a));
}, Za, J, ab = globalThis.TextDecoder && new TextDecoder(), bb = (a, b, c, d) => {
  c = b + c;
  if (d) {
    return c;
  }
  for (; a[b] && !(b >= c);) {
    ++b;
  }
  return b;
}, cb = (a, b = 0, c, d) => {
  c = bb(a, b, c, d);
  if (c - b > 16 && a.buffer && ab) {
    return ab.decode(a.subarray(b, c));
  }
  for (d = ""; b < c;) {
    var e = a[b++];
    if (e & 128) {
      var f = a[b++] & 63;
      if ((e & 224) == 192) {
        d += String.fromCharCode((e & 31) << 6 | f);
      } else {
        var g = a[b++] & 63;
        (e & 240) == 224 ? e = (e & 15) << 12 | f << 6 | g : ((e & 248) != 240 && $a(`Invalid UTF-8 leading byte ${Aa(e)} encountered when deserializing a UTF-8 string in wasm memory to a JS string!`), e = (e & 7) << 18 | f << 12 | g << 6 | a[b++] & 63);
        e < 65536 ? d += String.fromCharCode(e) : (e -= 65536, d += String.fromCharCode(55296 | e >> 10, 56320 | e & 1023));
      }
    } else {
      d += String.fromCharCode(e);
    }
  }
  return d;
}, db = {}, C = (a, b, c) => {
  l(typeof a === "number", `UTF8ToString expects a number (got ${typeof a})`);
  var d = b == null && a >= 65536 && a < 121756;
  if (d) {
    var e = db[a];
    if (e != null) {
      return e;
    }
  }
  e = a ? cb(J, a, b, c) : "";
  d && (db[a] = e);
  return e;
};
class eb {
  constructor(a) {
    this.N = a;
    this.i = a - 24;
  }
  init(a, b) {
    B[this.i + 16 >> 2] = 0;
    B[this.i + 4 >> 2] = a;
    B[this.i + 8 >> 2] = b;
  }
}
var fb = [], gb = 0, hb = null, kb = a => {
  var b = hb?.N;
  if (!b) {
    return ib(0), 0;
  }
  var c = new eb(b);
  B[c.i + 16 >> 2] = b;
  var d = B[c.i + 4 >> 2];
  if (!d) {
    return ib(0), b;
  }
  for (var e of a) {
    if (!e || e === d) {
      break;
    }
    if (jb(e, d, c.i + 16)) {
      return ib(e), b;
    }
  }
  ib(d);
  return b;
}, lb = {}, M = a => {
  var b = a, c = a >= 65536 && a < 121756;
  if (c) {
    var d = lb[b];
    if (d != null) {
      return d;
    }
  }
  for (d = "";;) {
    var e = J[a++];
    if (!e) {
      break;
    }
    d += String.fromCharCode(e);
  }
  c && (lb[b] = d);
  return d;
}, O = a => {
  if (a === null) {
    return "null";
  }
  var b = typeof a;
  return b === "object" || b === "array" || b === "function" ? a.toString() : "" + a;
}, mb = (a, b, c, d) => {
  if (b < c || b > d) {
    throw new TypeError(`Passing a number "${O(b)}" from JS side to C/C++ side to an argument of type "${a}", which is outside the valid range [${c}, ${d}]!`);
  }
}, Ea, Ja, Fa, Ka, nb = (a, b, c) => {
  switch(b) {
    case 1:
      return c ? d => I[d] : d => J[d];
    case 2:
      return c ? d => Ea[d >> 1] : d => Fa[d >> 1];
    case 4:
      return c ? d => Ga[d >> 2] : d => B[d >> 2];
    case 8:
      return c ? d => Ja[d >> 3] : d => Ka[d >> 3];
    default:
      throw new TypeError(`invalid integer width (${b}): ${a}`);
  }
}, ob = {}, P = {};
class Q extends Error {
  constructor(a) {
    super(a);
    this.name = "BindingError";
  }
}
var pb = a => {
  throw new Q(a);
}, qb = {};
function rb(a, b, c = {}) {
  var d = b.name;
  if (!a) {
    throw new Q(`type "${d}" must have a positive integer typeid pointer`);
  }
  if (P[a]) {
    if (c.aa) {
      return;
    }
    throw new Q(`Cannot register type '${d}' twice`);
  }
  P[a] = b;
  delete qb[a];
  ob[a] && (b = ob[a], delete ob[a], b.forEach(e => e()));
}
function R(a, b, c = {}) {
  return rb(a, b, c);
}
var sb = (a, b, c) => {
  if (b === c) {
    return a;
  }
  if (void 0 === c.v) {
    return null;
  }
  a = sb(a, b, c.v);
  return a === null ? null : c.Y(a);
}, tb = new Map(), ub = (a, b) => {
  if (b === void 0) {
    throw new Q("ptr should not be undefined");
  }
  for (; a.v;) {
    b = a.K(b), a = a.v;
  }
  return tb.get(b);
};
class vb extends Error {
  constructor(a) {
    super(a);
    this.name = "InternalError";
  }
}
var xb = (a, b) => {
  if (!b.m || !b.i) {
    throw new vb("makeClassHandle requires ptr and ptrType");
  }
  if (!!b.B !== !!b.u) {
    throw new vb("Both smartPtrType and smartPtr must be specified");
  }
  b.count = {value:1};
  return wb(Object.create(a, {h:{value:b, writable:!0}}));
}, yb = {};
function zb(a) {
  function b() {
    return this.M ? xb(this.j.D, {m:this.da, i:c, B:this, u:a}) : xb(this.j.D, {m:this, i:a});
  }
  var c = this.$(a);
  if (!c) {
    return this.T(a), null;
  }
  var d = ub(this.j, c);
  if (void 0 !== d) {
    if (0 === d.h.count.value) {
      return d.h.i = c, d.h.u = a, d.clone();
    }
    d = d.clone();
    this.T(a);
    return d;
  }
  d = this.j.Z(c);
  d = yb[d];
  if (!d) {
    return b.call(this);
  }
  d = this.L ? d.X : d.pointerType;
  var e = sb(c, this.j, d.j);
  return e === null ? b.call(this) : this.M ? xb(d.j.D, {m:d, i:e, B:this, u:a}) : xb(d.j.D, {m:d, i:e});
}
var Ab = !1, Bb = () => {
}, wb = a => {
  if (!globalThis.FinalizationRegistry) {
    return wb = b => b, a;
  }
  Ab = new FinalizationRegistry(b => {
    console.warn(b.ba);
    b = b.h;
    --b.count.value;
    0 === b.count.value && (b.u ? b.B.F(b.u) : b.m.j.F(b.i));
  });
  wb = b => {
    var c = b.h;
    if (c.u) {
      var d = {h:c};
      c = Error(`Embind found a leaked C++ instance ${c.m.j.name} <${Aa(c.i)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);
      "captureStackTrace" in Error && Error.captureStackTrace(c, zb);
      d.ba = c.stack.replace(/^Error: /, "");
      Ab.register(b, d, b);
    }
    return b;
  };
  Bb = b => {
    Ab.unregister(b);
  };
  return wb(a);
}, Cb = [], Db = a => {
  throw new Q(a.h.m.j.name + " instance already deleted");
};
function Eb() {
}
function Fb(a, b, c, d, e, f, g, h) {
  this.name = a;
  this.constructor = b;
  this.D = c;
  this.F = d;
  this.v = e;
  this.Z = f;
  this.K = g;
  this.Y = h;
  this.ea = [];
}
var Gb = (a, b, c) => {
  for (; b !== c;) {
    if (!b.K) {
      throw new Q(`Expected null or instance of ${c.name}, got an instance of ${b.name}`);
    }
    a = b.K(a);
    b = b.v;
  }
  return a;
};
function Hb(a, b) {
  if (b === null) {
    if (this.O) {
      throw new Q(`null is not a valid ${this.name}`);
    }
    return 0;
  }
  if (!b.h) {
    throw new Q(`Cannot pass "${O(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new Q(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  return Gb(b.h.i, b.h.m.j, this.j);
}
var Ib = [], S = [0, 1, , 1, null, 1, !0, 1, !1, 1], T = a => {
  if (!a) {
    throw new Q(`Cannot use deleted val. handle = ${a}`);
  }
  l(a === 2 || S[a] !== void 0 && a % 2 === 0, `invalid handle: ${a}`);
  return S[a];
}, U = a => {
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
      let b = Ib.pop() || S.length;
      S[b] = a;
      S[b + 1] = 1;
      return b;
  }
};
function Jb(a, b) {
  if (b === null) {
    if (this.O) {
      throw new Q(`null is not a valid ${this.name}`);
    }
    if (this.M) {
      var c = this.fa();
      a !== null && a.push(this.F, c);
      return c;
    }
    return 0;
  }
  if (!b || !b.h) {
    throw new Q(`Cannot pass "${O(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new Q(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  if (!this.L && b.h.m.L) {
    throw new Q(`Cannot convert argument of type ${b.h.B ? b.h.B.name : b.h.m.name} to parameter type ${this.name}`);
  }
  c = Gb(b.h.i, b.h.m.j, this.j);
  if (this.M) {
    if (void 0 === b.h.u) {
      throw new Q("Passing raw pointer to smart pointer is illegal");
    }
    switch(this.ha) {
      case 0:
        if (b.h.B === this) {
          c = b.h.u;
        } else {
          throw new Q(`Cannot convert argument of type ${b.h.B ? b.h.B.name : b.h.m.name} to parameter type ${this.name}`);
        }
        break;
      case 1:
        c = b.h.u;
        break;
      case 2:
        if (b.h.B === this) {
          c = b.h.u;
        } else {
          var d = b.clone();
          c = this.ga(c, U(() => d["delete"]()));
          a !== null && a.push(this.F, c);
        }
        break;
      default:
        throw new Q("Unsupported sharing policy");
    }
  }
  return c;
}
function Kb(a) {
  return this.l(B[a >> 2]);
}
function Lb(a, b) {
  if (b === null) {
    if (this.O) {
      throw new Q(`null is not a valid ${this.name}`);
    }
    return 0;
  }
  if (!b.h) {
    throw new Q(`Cannot pass "${O(b)}" as a ${this.name}`);
  }
  if (!b.h.i) {
    throw new Q(`Cannot pass deleted object as a pointer of type ${this.name}`);
  }
  if (b.h.m.L) {
    throw new Q(`Cannot convert argument of type ${b.h.m.name} to parameter type ${this.name}`);
  }
  return Gb(b.h.i, b.h.m.j, this.j);
}
function Mb(a, b, c, d, e, f, g, h, k, n, m) {
  this.name = a;
  this.j = b;
  this.O = c;
  this.L = d;
  this.M = e;
  this.da = f;
  this.ha = g;
  this.U = h;
  this.fa = k;
  this.ga = n;
  this.F = m;
  e || b.v !== void 0 ? (this.o = Jb, e && (this.ia = !0)) : this.o = d ? Hb : Lb;
}
var Nb = (a, b) => Object.defineProperty(b, "name", {value:a}), Ob = [], V = a => {
  var b = Ob[a];
  b || (Ob[a] = b = Pb.get(a));
  l(Pb.get(a) == b, "table mirror is out of date");
  return b;
}, W = (a, b, c = !1) => {
  l(!c, "async bindings are only supported with JSPI");
  a = M(a);
  c = V(b);
  if (typeof c !== "function") {
    throw new Q(`unknown function pointer with signature ${a}: ${b}`);
  }
  return c;
}, Qb = (a, b, c) => {
  if (void 0 === a[b].C) {
    var d = a[b];
    a[b] = function(...e) {
      if (!a[b].C[e.length]) {
        throw new Q(`Function '${c}' called with an invalid number of arguments (${e.length}) - expects one of (${a[b].C})!`);
      }
      return a[b].C[e.length].apply(this, e);
    };
    a[b].C = [];
    a[b].C[d.G] = d;
  }
}, Rb = Object.hasOwn, Sb = (a, b) => {
  if (Rb(Module, a)) {
    throw new Q(`Cannot register public name '${a}' twice`);
  }
  Module[a] = b;
  Module[a].G = void 0;
}, Tb = a => {
  l(typeof a === "string");
  a = a.replace(/[^a-zA-Z0-9_]/g, "$");
  var b = a.charCodeAt(0);
  return b >= 48 && b <= 57 ? `_${a}` : a;
}, Ub = (a, b) => {
  if (!Rb(Module, a)) {
    throw new vb("Replacing nonexistent public symbol");
  }
  Module[a] = b;
  Module[a].G = void 0;
};
class Vb extends Error {
}
var Xb = a => {
  a = Wb(a);
  var b = M(a);
  ra(a);
  return b;
}, Yb = (a, b) => {
  function c(f) {
    e[f] || P[f] || (qb[f] ? qb[f].forEach(c) : (d.push(f), e[f] = !0));
  }
  var d = [], e = {};
  b.forEach(c);
  throw new Vb(`${a}: ` + d.map(Xb).join([", "]));
}, X = (a, b, c) => {
  function d(h) {
    h = c(h);
    if (h.length !== a.length) {
      throw new vb("Mismatched type converter count");
    }
    for (var k = 0; k < a.length; ++k) {
      R(a[k], h[k]);
    }
  }
  a.forEach(h => qb[h] = b);
  var e = Array(b.length), f = [], g = 0;
  for (let [h, k] of b.entries()) {
    if (P[k]) {
      e[h] = P[k];
    } else {
      f.push(k);
      let n;
      (ob[n = k] ?? (ob[n] = [])).push(() => {
        e[h] = P[k];
        ++g;
        g === f.length && d(e);
      });
    }
  }
  0 === f.length && d(e);
};
function Zb(a, b, c, d, e) {
  (a < b || a > c) && e(`function ${d} called with ${a} arguments, expected ${b == c ? b : `${b} to ${c}`}`);
}
var $b = a => {
  for (; a.length;) {
    var b = a.pop();
    a.pop()(b);
  }
}, ac = {ftfn0:function(a, b, c, d, e, f, g, h, k, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    h(arguments.length, k, n, a, b);
    var m = c(d);
    return f(m);
  };
}, ftfn1:function(a, b, c, d, e, f, g, h, k, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    k(arguments.length, n, m, a, b);
    var p = h(null, q);
    p = c(d, p);
    return f(p);
  };
}, ftfn2:function(a, b, c, d, e, f, g, h, k, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = h(null, p), v = k(null, r);
    t = c(d, t, v);
    return f(t);
  };
}, ftfn3:function(a, b, c, d, e, f, g, h, k, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var y = h(null, r), F = k(null, t), x = n(null, v);
    y = c(d, y, F, x);
    return f(y);
  };
}, ftfn4:function(a, b, c, d, e, f, g, h, k, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, y, F) {
    q(arguments.length, p, r, a, b);
    var x = h(null, t), G = k(null, v), K = n(null, y), N = m(null, F);
    x = c(d, x, G, K, N);
    return f(x);
  };
}, tffn0:function(a, b, c, d, e, f, g, h, k, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    h(arguments.length, k, n, a, b);
    var m = g(null, this);
    c(d, m);
  };
}, tffn1:function(a, b, c, d, e, f, g, h, k, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    k(arguments.length, n, m, a, b);
    var p = g(null, this), r = h(null, q);
    c(d, p, r);
  };
}, tffn2:function(a, b, c, d, e, f, g, h, k, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = g(null, this), v = h(null, p), y = k(null, r);
    c(d, t, v, y);
  };
}, tffn3:function(a, b, c, d, e, f, g, h, k, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var y = g(null, this), F = h(null, r), x = k(null, t), G = n(null, v);
    c(d, y, F, x, G);
  };
}, tffn4:function(a, b, c, d, e, f, g, h, k, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, y, F) {
    q(arguments.length, p, r, a, b);
    var x = g(null, this), G = h(null, t), K = k(null, v), N = n(null, y), Y = m(null, F);
    c(d, x, G, K, N, Y);
  };
}, tffn5:function(a, b, c, d, e, f, g, h, k, n, m, q, p, r, t) {
  if (arguments.length !== 15) {
    throw Error(a + "Expected 15 closure arguments " + arguments.length + " given.");
  }
  return function(v, y, F, x, G) {
    p(arguments.length, r, t, a, b);
    var K = g(null, this), N = h(null, v), Y = k(null, y), Wa = n(null, F), Xa = m(null, x), Ya = q(null, G);
    c(d, K, N, Y, Wa, Xa, Ya);
  };
}, ttfn0:function(a, b, c, d, e, f, g, h, k, n) {
  if (arguments.length !== 10) {
    throw Error(a + "Expected 10 closure arguments " + arguments.length + " given.");
  }
  return function() {
    h(arguments.length, k, n, a, b);
    var m = g(null, this);
    m = c(d, m);
    return f(m);
  };
}, ttfn1:function(a, b, c, d, e, f, g, h, k, n, m) {
  if (arguments.length !== 11) {
    throw Error(a + "Expected 11 closure arguments " + arguments.length + " given.");
  }
  return function(q) {
    k(arguments.length, n, m, a, b);
    var p = g(null, this), r = h(null, q);
    p = c(d, p, r);
    return f(p);
  };
}, ttfn2:function(a, b, c, d, e, f, g, h, k, n, m, q) {
  if (arguments.length !== 12) {
    throw Error(a + "Expected 12 closure arguments " + arguments.length + " given.");
  }
  return function(p, r) {
    n(arguments.length, m, q, a, b);
    var t = g(null, this), v = h(null, p), y = k(null, r);
    t = c(d, t, v, y);
    return f(t);
  };
}, ttfn3:function(a, b, c, d, e, f, g, h, k, n, m, q, p) {
  if (arguments.length !== 13) {
    throw Error(a + "Expected 13 closure arguments " + arguments.length + " given.");
  }
  return function(r, t, v) {
    m(arguments.length, q, p, a, b);
    var y = g(null, this), F = h(null, r), x = k(null, t), G = n(null, v);
    y = c(d, y, F, x, G);
    return f(y);
  };
}, ttfn4:function(a, b, c, d, e, f, g, h, k, n, m, q, p, r) {
  if (arguments.length !== 14) {
    throw Error(a + "Expected 14 closure arguments " + arguments.length + " given.");
  }
  return function(t, v, y, F) {
    q(arguments.length, p, r, a, b);
    var x = g(null, this), G = h(null, t), K = k(null, v), N = n(null, y), Y = m(null, F);
    x = c(d, x, G, K, N, Y);
    return f(x);
  };
}, ttfn5:function(a, b, c, d, e, f, g, h, k, n, m, q, p, r, t) {
  if (arguments.length !== 15) {
    throw Error(a + "Expected 15 closure arguments " + arguments.length + " given.");
  }
  return function(v, y, F, x, G) {
    p(arguments.length, r, t, a, b);
    var K = g(null, this), N = h(null, v), Y = k(null, y), Wa = n(null, F), Xa = m(null, x), Ya = q(null, G);
    K = c(d, K, N, Y, Wa, Xa, Ya);
    return f(K);
  };
}};
function bc(a, b, c, d, e, f) {
  var g = b.length;
  if (g < 2) {
    throw new Q("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
  }
  l(!f, "async bindings are only supported with JSPI");
  c = b[1] !== null && c !== null;
  var h;
  a: {
    for (h = 1; h < b.length; ++h) {
      if (b[h]?.ia) {
        h = !0;
        break a;
      }
    }
    h = !1;
  }
  a: {
    for (var k = 1; k < b.length; ++k) {
      if (b[k] !== null && b[k].ja) {
        var n = !0;
        break a;
      }
    }
    n = !1;
  }
  k = n && !f && !h;
  n && !k && (h = !0);
  n = !b[0].P;
  var m = g - 2;
  var q = b.length - 2;
  for (var p = b.length - 1; p >= 2 && b[p].optional; --p) {
    q--;
  }
  p = b[0];
  var r = b[1];
  d = [a, pb, d, e, $b, p.l.bind(p), r?.o.bind(r)];
  k && d.push(Va, Ua);
  for (e = 2; e < g; ++e) {
    p = b[e], d.push(p.o.bind(p));
  }
  d.push(Zb, q, m);
  b = `${c ? "t" : "f"}${n ? "t" : "f"}${f ? "t" : "f"}${k ? "s" : h ? "d" : "n"}${m}`;
  f = ac[b];
  l(f, `Missing embind invoker for signature: ${b}`);
  b = f(...d);
  return Nb(a, b);
}
var cc = (a, b) => {
  for (var c = [], d = 0; d < a; d++) {
    c.push(B[b + d * 4 >> 2]);
  }
  return c;
}, dc = a => {
  a = a.trim();
  var b = a.indexOf("(");
  if (b === -1) {
    return a;
  }
  l(a.endsWith(")"), "Parentheses for argument names should match.");
  return a.slice(0, b);
}, ec = (a, b, c) => {
  if (!(a instanceof Object)) {
    throw new Q(`${c} with invalid "this": ${a}`);
  }
  if (!(a instanceof b.j.constructor)) {
    throw new Q(`${c} incompatible with "this" of type ${a.constructor.name}`);
  }
  if (!a.h.i) {
    throw new Q(`cannot call emscripten binding method ${c} on deleted object`);
  }
  return Gb(a.h.i, a.h.m.j, b.j);
}, fc = [], hc = a => {
  if (a > 9 && 0 === --S[a + 1]) {
    l(S[a] !== void 0, "decref for unallocated handle");
    var b = S[a];
    S[a] = void 0;
    var c = fc[a];
    c && (fc[a] = void 0, c(b));
    Ib.push(a);
  }
}, ic = {name:"emscripten::val", l:a => {
  var b = T(a);
  hc(a);
  return b;
}, o:(a, b) => U(b), A:Kb}, jc = (a, b, c) => {
  switch(b) {
    case 1:
      return c ? function(d) {
        return this.l(I[d]);
      } : function(d) {
        return this.l(J[d]);
      };
    case 2:
      return c ? function(d) {
        return this.l(Ea[d >> 1]);
      } : function(d) {
        return this.l(Fa[d >> 1]);
      };
    case 4:
      return c ? function(d) {
        return this.l(Ga[d >> 2]);
      } : function(d) {
        return this.l(B[d >> 2]);
      };
    default:
      throw new TypeError(`invalid integer width (${b}): ${a}`);
  }
}, kc = (a, b) => {
  var c = P[a];
  if (void 0 === c) {
    throw a = `${b} has unknown type ${Xb(a)}`, new Q(a);
  }
  return c;
}, Ha, Ia, lc = (a, b) => {
  switch(b) {
    case 4:
      return function(c) {
        return this.l(Ha[c >> 2]);
      };
    case 8:
      return function(c) {
        return this.l(Ia[c >> 3]);
      };
    default:
      throw new TypeError(`invalid float width (${b}): ${a}`);
  }
}, mc = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0, nc = (a, b, c) => {
  l(a % 2 == 0, "pointer passed to UTF16ToString must be 2-byte aligned");
  a >>= 1;
  b = bb(Fa, a, Math.floor(b / 2), c);
  if (b - a > 16 && mc) {
    return mc.decode(Fa.subarray(a, b));
  }
  for (c = ""; a < b; ++a) {
    c += String.fromCharCode(Fa[a]);
  }
  return c;
}, oc = (a, b, c) => {
  l(a % 4 == 0, "pointer passed to UTF32ToString must be 2-byte aligned");
  var d = "";
  a >>= 2;
  for (var e = 0; !(e * 4 + 4 > b); e++) {
    var f = B[a + e];
    if (!f && !c) {
      break;
    }
    d += String.fromCodePoint(f);
  }
  return d;
}, pc = a => a.length * 2, qc = a => {
  for (var b = 0, c = 0; c < a.length; ++c) {
    a.codePointAt(c) > 65535 && c++, b += 4;
  }
  return b;
}, rc = (a, b, c = 2147483647) => {
  l(b % 2 == 0, "pointer passed to stringToUTF16 must be 2-byte aligned");
  l(typeof c === "number", "stringToUTF16 requires a third parameter that specifies the length of the output buffer");
  if (c < 2) {
    return 0;
  }
  c -= 2;
  var d = b;
  c = c < a.length * 2 ? Math.floor(c / 2) : a.length;
  for (var e = 0; e < c; ++e) {
    Ea[b >> 1] = a.charCodeAt(e), b += 2;
  }
  Ea[b >> 1] = 0;
  return b - d;
}, sc = (a, b, c = 2147483647) => {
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
    Ga[b >> 2] = f;
    b += 4;
    if (b + 4 > c) {
      break;
    }
  }
  Ga[b >> 2] = 0;
  return b - d;
}, tc = [], uc = a => {
  var b = tc.length;
  tc.push(a);
  return b;
}, vc = {}, wc = a => {
  var b = vc[a];
  return b === void 0 ? M(a) : b;
}, xc = {"1f1":a => (b, c, d, e) => {
  b = T(b);
  e = a(e);
  b[wc(c)](e);
}, "3t1":(a, b) => (c, d, e, f) => {
  d = b(f);
  c = [];
  d = a(c, d);
  c.length && (B[e >> 2] = U(c));
  return d;
}}, yc = (a, b) => {
  for (var c = Array(a), d = 0; d < a; ++d) {
    c[d] = kc(B[b + d * 4 >> 2], `parameter ${d}`);
  }
  return c;
}, zc = a => T(B[a >> 2]), Ac = [], Bc = [null, [], []];
(() => {
  var a = Eb.prototype;
  Object.assign(a, {isAliasOf:function(c) {
    if (!(this instanceof Eb && c instanceof Eb)) {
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
    this.h.i || Db(this);
    if (this.h.J) {
      return this.h.count.value += 1, this;
    }
    var c = wb, d = Object, e = d.create, f = Object.getPrototypeOf(this), g = this.h;
    c = c(e.call(d, f, {h:{value:{count:g.count, I:g.I, J:g.J, i:g.i, m:g.m, u:g.u, B:g.B}}}));
    c.h.count.value += 1;
    c.h.I = !1;
    return c;
  }, ["delete"]() {
    this.h.i || Db(this);
    if (this.h.I && !this.h.J) {
      throw new Q("Object already scheduled for deletion");
    }
    Bb(this);
    var c = this.h;
    --c.count.value;
    0 === c.count.value && (c.u ? c.B.F(c.u) : c.m.j.F(c.i));
    this.h.J || (this.h.u = void 0, this.h.i = void 0);
  }, isDeleted:function() {
    return !this.h.i;
  }, deleteLater:function() {
    this.h.i || Db(this);
    if (this.h.I && !this.h.J) {
      throw new Q("Object already scheduled for deletion");
    }
    Cb.push(this);
    this.h.I = !0;
    return this;
  }});
  var b = Symbol.dispose;
  b && (a[b] = a["delete"]);
})();
Object.assign(Mb.prototype, {$(a) {
  this.U && (a = this.U(a));
  return a;
}, T(a) {
  this.F?.(a);
}, A:Kb, l:zb});
l(S.length === 10);
Module.print && (ma = Module.print);
Module.printErr && (u = Module.printErr);
Module.FS_createDataFile = Pa;
Module.FS_createPreloadedFile = Pa;
H("fetchSettings");
H("logReadFiles");
H("loadSplitModule");
H("onMalloc");
H("onRealloc");
H("onFree");
H("onSbrkGrow");
H("onCOSCacheHit");
H("onCOSCacheMiss");
H("onCOSStore");
H("GL_MAX_TEXTURE_IMAGE_UNITS");
H("SDL_canPlayWithWebAudio");
H("SDL_numSimultaneouslyQueuedBuffers");
H("freePreloadedMediaOnUse");
H("preinitializedWebGLContext");
H("keyboardListeningElement");
H("doNotCaptureKeyboard");
H("extraStackTrace");
H("preloadPlugins");
H("preMainLoop");
H("postMainLoop");
H("forcedAspectRatio");
H("mainScriptUrlOrBlob");
H("onFullScreen");
H("INITIAL_MEMORY");
H("wasmMemory");
H("wasmBinary");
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
var Cc = Module.preInit;
if (Cc) {
  for (typeof Cc === "function" && (Module.preInit = Cc = [Cc]); Cc.length > 0;) {
    Cc.shift()();
  }
}
ua("preInit");
"writeI53ToI64 writeI53ToI64Clamped writeI53ToI64Signaling writeI53ToU64Clamped writeI53ToU64Signaling readI53FromI64 readI53FromU64 convertI32PairToI53 convertI32PairToI53Checked convertU32PairToI53 getTempRet0 zeroMemory exitJS withStackSave strError inetPton4 inetNtop4 inetPton6 inetNtop6 runMainThreadEmAsm jstoi_q getExecutableName autoResumeAudioContext getDynCaller dynCall handleException keepRuntimeAlive runtimeKeepalivePush runtimeKeepalivePop callUserCallback maybeExit asyncLoad asmjsMangle mmapAlloc HandleAllocator getUniqueRunDependency addRunDependency removeRunDependency addOnInit addOnPostCtor addOnPreMain addOnExit STACK_SIZE POINTER_SIZE ASSERTIONS ccall cwrap convertJsFunctionToWasm getEmptyTableSlot updateTableMap getFunctionAddress removeFunction setValue getValue intArrayFromString intArrayToString stringToAscii stringToNewUTF8 stringToUTF8OnStack writeArrayToMemory registerKeyEventCallback maybeCStringToJsString findEventTarget getBoundingClientRect fillMouseEventData registerMouseEventCallback registerWheelEventCallback registerUiEventCallback registerFocusEventCallback fillDeviceOrientationEventData registerDeviceOrientationEventCallback fillDeviceMotionEventData registerDeviceMotionEventCallback screenOrientation fillOrientationChangeEventData registerOrientationChangeEventCallback fillFullscreenChangeEventData registerFullscreenChangeEventCallback callCanvasResizedCallback JSEvents_requestFullscreen JSEvents_resizeCanvasForFullscreen registerRestoreOldStyle hideEverythingExceptGivenElement restoreHiddenElements setLetterbox currentFullscreenStrategy softFullscreenResizeWebGLRenderTarget doRequestFullscreen fillPointerlockChangeEventData registerPointerlockChangeEventCallback registerPointerlockErrorEventCallback requestPointerLock fillVisibilityChangeEventData registerVisibilityChangeEventCallback registerTouchEventCallback fillGamepadEventData registerGamepadEventCallback registerBeforeUnloadEventCallback fillBatteryEventData registerBatteryEventCallback setCanvasElementSize getCanvasElementSize jsStackTrace getCallstack convertPCtoSourceLocation getEnvStrings checkWasiClock wasiRightsToMuslOFlags wasiOFlagsToMuslOFlags initRandomFill randomFill safeSetTimeout safeClearTimeout setImmediateWrapped safeRequestAnimationFrame clearImmediateWrapped registerPostMainLoop registerPreMainLoop getPromise makePromise addPromise idsToPromises makePromiseCallback incrementUncaughtExceptionCount decrementUncaughtExceptionCount Browser_asyncPrepareDataCounter isLeapYear ydayFromDate arraySum addDays getSocketFromFD getSocketAddress heapObjectForWebGLType toTypedArrayIndex webgl_enable_ANGLE_instanced_arrays webgl_enable_OES_vertex_array_object webgl_enable_WEBGL_draw_buffers webgl_enable_WEBGL_multi_draw webgl_enable_EXT_polygon_offset_clamp webgl_enable_EXT_clip_control webgl_enable_WEBGL_polygon_mode emscriptenWebGLGet computeUnpackAlignedImageSize colorChannelsInGlTextureFormat emscriptenWebGLGetTexPixelData emscriptenWebGLGetUniform webglGetProgramUniformLocation webglGetUniformLocation webglPrepareUniformLocationsBeforeFirstUse webglGetLeftBracePos emscriptenWebGLGetVertexAttrib __glGetActiveAttribOrUniform writeGLArray registerWebGlEventCallback runAndAbortIfError writeStringToMemory writeAsciiToMemory allocateUTF8 allocateUTF8OnStack demangle stackTrace getNativeTypeSize getInheritedInstanceCount getLiveInheritedInstances getFunctionArgsName PureVirtualError createJsInvoker registerInheritedInstance unregisterInheritedInstance installIndexedIterator setDelayFunction count_emval_handles isCppExceptionObject".split(" ").forEach(function(a) {
  va(a);
});
"run out err callMain abort wasmExports writeStackCookie checkStackCookie INT53_MAX INT53_MIN bigintToI53Checked HEAP8 HEAPU8 HEAP16 HEAPU16 HEAP32 HEAPU32 HEAPF32 HEAPF64 HEAP64 HEAPU64 stackSave stackRestore stackAlloc setTempRet0 createNamedFunction ptrToString getHeapMax growMemory ENV ERRNO_CODES warnOnce readEmAsmArgsArray readEmAsmArgs runEmAsmFunction getWasmTableEntry alignMemory wasmTable wasmMemory noExitRuntime addOnPreRun addOnPostRun STACK_ALIGN freeTableIndexes functionsInTableMap addFunction PATH PATH_FS UTF8Decoder UTF8ArrayToString UTF8ToString stringToUTF8Array stringToUTF8 lengthBytesUTF8 AsciiToString UTF16Decoder UTF16ToString stringToUTF16 lengthBytesUTF16 UTF32ToString stringToUTF32 lengthBytesUTF32 JSEvents specialHTMLTargets findCanvasEventTarget restoreOldWindowedStyle UNWIND_CACHE ExitStatus flush_NO_FILESYSTEM emSetImmediate emClearImmediate promiseMap uncaughtExceptionCount exceptionLast exceptionCaught ExceptionInfo findMatchingCatch getExceptionMessageCommon incrementExceptionRefcount decrementExceptionRefcount getExceptionMessage Browser requestFullscreen setCanvasSize createContext wget MONTH_DAYS_REGULAR MONTH_DAYS_LEAP MONTH_DAYS_REGULAR_CUMULATIVE MONTH_DAYS_LEAP_CUMULATIVE SYSCALLS tempFixedLengthArray miniTempWebGLFloatBuffers miniTempWebGLIntBuffers GL AL GLUT EGL GLEW IDBStore SDL SDL_gfx print printErr jstoi_s InternalError BindingError throwInternalError throwBindingError registeredTypes awaitingDependencies typeDependencies tupleRegistrations structRegistrations sharedRegisterType whenDependentTypesAreResolved getTypeName getFunctionName heap32VectorToArray requireRegisteredType usesDestructorStack argsUseStackAlloc checkArgCount getEnumValueType getRequiredArgCount UnboundTypeError invokerFunctions EmValType EmValOptionalType throwUnboundTypeError ensureOverloadTable exposePublicSymbol replacePublicSymbol embindRepr registeredInstances getBasestPointer getInheritedInstance registeredPointers registerType integerReadValueFromPointer enumReadValueFromPointer floatReadValueFromPointer assertIntegerRange readPointer runDestructors craftInvokerFunction embind__requireFunction genericPointerToWireType constNoSmartPtrRawPointerToWireType nonConstNoSmartPtrRawPointerToWireType init_RegisteredPointer RegisteredPointer RegisteredPointer_fromWireType runDestructor releaseClassHandle finalizationRegistry detachFinalizer attachFinalizer makeClassHandle init_ClassHandle ClassHandle throwInstanceAlreadyDeleted deletionQueue flushPendingDeletes delayFunction RegisteredClass shallowCopyInternalPointer downcastPointer upcastPointer validateThis makeLegalFunctionName emval_freelist emval_exception_decrefs emval_handles emval_symbols getStringOrSymbol Emval emval_returnValue emval_lookupTypes emval_methodCallers emval_addMethodCaller emval_invokerFunctions".split(" ").forEach(va);
var Dc = {122528:() => {
  Module.pavedata.type = Module["pavedata.type"];
  delete Module["pavedata.type"];
  Module.pavedata.direction = Module["pavedata.direction"];
  delete Module["pavedata.direction"];
  Module.LEsystem.resulttype = Module["LEsystem.resulttype"];
  delete Module["LEsystem.resulttype"];
}}, ra = E("_free"), Ec = E("_malloc"), Wb = E("___getTypeName"), xa = E("_emscripten_stack_get_end"), Z = E("_setThrew"), ib = E("__emscripten_tempret_set"), Fc = E("_emscripten_stack_init"), D = E("__emscripten_stack_restore"), pa = E("__emscripten_stack_alloc"), A = E("_emscripten_stack_get_current"), Gc = E("___cxa_increment_exception_refcount"), qa = E("___get_exception_message"), jb = E("___cxa_can_catch"), Hc = E("___cxa_get_exception_ptr"), Da = E("wasmMemory"), Pb = E("wasmTable"), fd = 
{__assert_fail:(a, b, c, d) => w(`Assertion failed: ${C(a)}, at: ` + [b ? C(b) : "unknown filename", c, d ? C(d) : "unknown function"]), __cxa_begin_catch:a => {
  var b = new eb(a);
  I[b.i + 12] == 0 && (I[b.i + 12] = 1, gb--);
  I[b.i + 13] = 0;
  fb.push(b);
  return Hc(a);
}, __cxa_find_matching_catch_2:() => kb([]), __cxa_find_matching_catch_3:a => kb([a]), __cxa_throw:(a, b, c) => {
  (new eb(a)).init(b, c);
  Gc(a);
  a = hb = new oa(a);
  gb++;
  throw a;
}, __resumeException:a => {
  a = hb ??= new oa(a);
  throw a;
}, _abort_js:() => w("native code called abort()"), _embind_register_bigint:(a, b, c, d, e) => {
  b = M(b);
  var f = d === 0n, g = h => h;
  if (f) {
    let h = c * 8;
    g = k => BigInt.asUintN(h, k);
    e = g(e);
  }
  R(a, {name:b, l:g, o:(h, k) => {
    if (typeof k === "number") {
      k = BigInt(k);
    } else if (typeof k !== "bigint") {
      throw new TypeError(`Cannot convert "${O(k)}" to ${b}`);
    }
    mb(b, k, d, e);
    return k;
  }, A:nb(b, c, !f)});
}, _embind_register_bool:(a, b, c, d) => {
  b = M(b);
  R(a, {name:b, l:function(e) {
    return !!e;
  }, o:function(e, f) {
    return f ? c : d;
  }, A:function(e) {
    return this.l(J[e]);
  }});
}, _embind_register_class:(a, b, c, d, e, f, g, h, k, n, m, q, p) => {
  m = M(m);
  f = W(e, f);
  h &&= W(g, h);
  n &&= W(k, n);
  p = W(q, p);
  var r = Tb(m);
  Sb(r, function() {
    Yb(`Cannot construct ${m} due to unbound types`, [d]);
  });
  X([a, b, c], d ? [d] : [], t => {
    t = t[0];
    if (d) {
      var v = t.j;
      var y = v.D;
    } else {
      y = Eb.prototype;
    }
    t = Nb(m, function(...K) {
      if (Object.getPrototypeOf(this) !== F) {
        throw new Q(`Use 'new' to construct ${m}`);
      }
      if (void 0 === x.H) {
        throw new Q(`${m} has no accessible constructor`);
      }
      var N = x.H[K.length];
      if (void 0 === N) {
        throw new Q(`Tried to invoke ctor of ${m} with invalid number of parameters (${K.length}) - expected (${Object.keys(x.H).toString()}) parameters instead!`);
      }
      return N.apply(this, K);
    });
    var F = Object.create(y, {constructor:{value:t}});
    t.prototype = F;
    var x = new Fb(m, t, F, p, v, f, h, n);
    if (x.v) {
      var G;
      (G = x.v).S ?? (G.S = []);
      x.v.S.push(x);
    }
    v = new Mb(m, x, !0, !1, !1);
    G = new Mb(m + "*", x, !1, !1, !1);
    y = new Mb(m + " const*", x, !1, !0, !1);
    yb[a] = {pointerType:G, X:y};
    Ub(r, t);
    return [v, G, y];
  });
}, _embind_register_class_constructor:(a, b, c, d, e, f) => {
  l(b > 0);
  var g = cc(b, c);
  e = W(d, e);
  X([], [a], h => {
    h = h[0];
    var k = `constructor ${h.name}`;
    void 0 === h.j.H && (h.j.H = []);
    if (void 0 !== h.j.H[b - 1]) {
      throw new Q(`Cannot register multiple constructors with identical number of parameters (${b - 1}) for class '${h.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
    }
    h.j.H[b - 1] = () => {
      Yb(`Cannot construct ${h.name} due to unbound types`, g);
    };
    X([], g, n => {
      n.splice(1, 0, null);
      h.j.H[b - 1] = bc(k, n, null, e, f);
      return [];
    });
    return [];
  });
}, _embind_register_class_function:(a, b, c, d, e, f, g, h, k) => {
  var n = cc(c, d);
  b = M(b);
  b = dc(b);
  f = W(e, f, k);
  X([], [a], m => {
    function q() {
      Yb(`Cannot call ${p} due to unbound types`, n);
    }
    m = m[0];
    var p = `${m.name}.${b}`;
    b.startsWith("@@") && (b = Symbol[b.substring(2)]);
    h && m.j.ea.push(b);
    var r = m.j.D, t = r[b];
    void 0 === t || void 0 === t.C && t.className !== m.name && t.G === c - 2 ? (q.G = c - 2, q.className = m.name, r[b] = q) : (Qb(r, b, p), r[b].C[c - 2] = q);
    X([], n, v => {
      v = bc(p, v, m, f, g, k);
      void 0 === r[b].C ? (v.G = c - 2, r[b] = v) : r[b].C[c - 2] = v;
      return [];
    });
    return [];
  });
}, _embind_register_class_property:(a, b, c, d, e, f, g, h, k, n) => {
  b = M(b);
  e = W(d, e);
  X([], [a], m => {
    m = m[0];
    var q = `${m.name}.${b}`, p = {get() {
      Yb(`Cannot access ${q} due to unbound types`, [c, g]);
    }, enumerable:!0, configurable:!0};
    p.set = k ? () => Yb(`Cannot access ${q} due to unbound types`, [c, g]) : () => {
      throw new Q(q + " is a read-only property");
    };
    Object.defineProperty(m.j.D, b, p);
    X([], k ? [c, g] : [c], r => {
      var t = r[0], v = {get() {
        var F = ec(this, m, q + " getter");
        return t.l(e(f, F));
      }, enumerable:!0};
      if (k) {
        k = W(h, k);
        var y = r[1];
        v.set = function(F) {
          var x = ec(this, m, q + " setter"), G = [];
          k(n, x, y.o(G, F));
          $b(G);
        };
      }
      Object.defineProperty(m.j.D, b, v);
      return [];
    });
    return [];
  });
}, _embind_register_emval:a => R(a, ic), _embind_register_enum:(a, b, c, d, e) => {
  b = M(b);
  e = e ? e === 1 ? "number" : "string" : "object";
  switch(e) {
    case "object":
      function g() {
      }g.values = {};
      R(a, {name:b, constructor:g, valueType:e, l:function(h) {
        return this.constructor.values[h];
      }, o:(h, k) => k.value, A:jc(b, c, d)});
      Sb(b, g);
      break;
    case "number":
      var f = {};
      R(a, {name:b, R:f, valueType:e, l:h => h, o:(h, k) => k, A:jc(b, c, d)});
      Sb(b, f);
      delete Module[b].G;
      break;
    case "string":
      f = {}, R(a, {name:b, W:{}, V:{}, R:f, valueType:e, l:function(h) {
        return this.V[h];
      }, o:function(h, k) {
        return this.W[k];
      }, A:jc(b, c, d)}), Sb(b, f), delete Module[b].G;
  }
}, _embind_register_enum_value:(a, b, c) => {
  var d = kc(a, "enum");
  b = M(b);
  switch(d.valueType) {
    case "object":
      a = d.constructor;
      d = Object.create(d.constructor.prototype, {value:{value:c}, constructor:{value:Nb(`${d.name}_${b}`, function() {
      })}});
      a.values[c] = d;
      a[b] = d;
      break;
    case "number":
      d.R[b] = c;
      break;
    case "string":
      d.W[b] = c, d.V[c] = b, d.R[b] = b;
  }
}, _embind_register_float:(a, b, c) => {
  b = M(b);
  R(a, {name:b, l:d => d, o:(d, e) => {
    if (typeof e !== "number" && typeof e !== "boolean") {
      throw new TypeError(`Cannot convert ${O(e)} to ${b}`);
    }
    return e;
  }, A:lc(b, c)});
}, _embind_register_integer:(a, b, c, d, e) => {
  b = M(b);
  var f = h => h;
  if (d === 0) {
    var g = 32 - 8 * c;
    f = h => h << g >>> g;
    e = f(e);
  }
  R(a, {name:b, l:f, o:(h, k) => {
    if (typeof k !== "number" && typeof k !== "boolean") {
      throw new TypeError(`Cannot convert "${O(k)}" to ${b}`);
    }
    mb(b, k, d, e);
    return k;
  }, A:nb(b, c, d !== 0)});
}, _embind_register_memory_view:(a, b, c) => {
  function d(f) {
    return new e(I.buffer, B[f + 4 >> 2], B[f >> 2]);
  }
  var e = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, Uint8ClampedArray, BigInt64Array, BigUint64Array][b];
  c = M(c);
  R(a, {name:c, l:d, A:d}, {aa:!0});
}, _embind_register_std_string:(a, b) => {
  b = M(b);
  R(a, {name:b, l(c) {
    var d = C(c + 4, B[c >> 2], !0);
    ra(c);
    return d;
  }, o(c, d) {
    d instanceof ArrayBuffer && (d = new Uint8Array(d));
    var e = typeof d === "string";
    if (!(e || ArrayBuffer.isView(d) && d.BYTES_PER_ELEMENT == 1)) {
      throw new Q("Cannot pass non-string to std::string");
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
    c = Ec(4 + g + 1);
    f = c + 4;
    B[c >> 2] = g;
    if (e) {
      if (g += 1, l(typeof g === "number", "stringToUTF8 requires a third parameter that specifies the length of the output buffer"), e = f, f = J, l(typeof d === "string", `stringToUTF8Array expects a string (got ${typeof d})`), g > 0) {
        g = e + g - 1;
        for (var h = 0; h < d.length; ++h) {
          var k = d.codePointAt(h);
          if (k <= 127) {
            if (e >= g) {
              break;
            }
            f[e++] = k;
          } else if (k <= 2047) {
            if (e + 1 >= g) {
              break;
            }
            f[e++] = 192 | k >> 6;
            f[e++] = 128 | k & 63;
          } else if (k <= 65535) {
            if (e + 2 >= g) {
              break;
            }
            f[e++] = 224 | k >> 12;
            f[e++] = 128 | k >> 6 & 63;
            f[e++] = 128 | k & 63;
          } else {
            if (e + 3 >= g) {
              break;
            }
            k > 1114111 && $a(`Invalid Unicode code point ${Aa(k)} encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF).`);
            f[e++] = 240 | k >> 18;
            f[e++] = 128 | k >> 12 & 63;
            f[e++] = 128 | k >> 6 & 63;
            f[e++] = 128 | k & 63;
            h++;
          }
        }
        f[e] = 0;
      }
    } else {
      J.set(d, f);
    }
    return c;
  }, A:Kb});
}, _embind_register_std_wstring:(a, b, c) => {
  c = M(c);
  if (b === 2) {
    var d = nc;
    var e = rc;
    var f = pc;
  } else {
    l(b === 4, "only 2-byte and 4-byte strings are currently supported"), d = oc, e = sc, f = qc;
  }
  R(a, {name:c, l:g => {
    var h = d(g + 4, B[g >> 2] * b, !0);
    ra(g);
    return h;
  }, o:(g, h) => {
    if (typeof h !== "string") {
      throw new Q(`Cannot pass non-string to C++ string type ${c}`);
    }
    g = f(h);
    var k = Ec(4 + g + b);
    B[k >> 2] = g / b;
    e(h, k + 4, g + b);
    return k;
  }, A:Kb});
}, _embind_register_void:(a, b) => {
  b = M(b);
  R(a, {P:!0, name:b, l:() => {
  }, o:() => {
  }});
}, _emval_array_to_memory_view:(a, b) => {
  a = T(a);
  b = T(b);
  a.set(b);
}, _emval_create_invoker:(a, b, c) => {
  var d;
  [b, ...d] = yc(a, b);
  var e = d.map(f => f == ic ? zc : f.A.bind(f));
  a--;
  c = `${c}${b.P ? "f" : "t"}${a}`;
  a = xc[c];
  l(a, `Missing emval invoker for signature: ${c}`);
  e = b.P ? e : [b.o.bind(b), ...e];
  e = a(...e);
  b = `methodCaller<(${d.map(f => f.name)}) => ${b.name}>`;
  return uc(Nb(b, e));
}, _emval_decref:hc, _emval_get_property:(a, b) => {
  a = T(a);
  b = T(b);
  return U(a[b]);
}, _emval_invoke:(a, b, c, d, e) => tc[a](b, c, d, e), _emval_new_array:() => U([]), _emval_new_cstring:a => U(wc(a)), _emval_new_object:() => U({}), _emval_run_destructors:a => {
  var b = T(a);
  $b(b);
  hc(a);
}, _emval_set_property:(a, b, c) => {
  a = T(a);
  b = T(b);
  c = T(c);
  a[b] = c;
}, emscripten_asm_const_int:(a, b, c) => {
  l(Array.isArray(Ac));
  l(c % 16 == 0);
  Ac.length = 0;
  for (var d; d = J[b++];) {
    var e = String.fromCharCode(d), f = ["d", "f", "i", "p"];
    f.push("j");
    l(f.includes(e), `Invalid character ${d}("${e}") in readEmAsmArgs! Use only [${f}], and do not specify "v" for void return argument.`);
    e = d != 105;
    e &= d != 112;
    c += e && c % 8 ? 4 : 0;
    Ac.push(d == 112 ? B[c >> 2] : d == 106 ? Ja[c >> 3] : d == 105 ? Ga[c >> 2] : Ia[c >> 3]);
    c += e ? 8 : 4;
  }
  l(Rb(Dc, a), `No EM_ASM constant found at address ${a}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`);
  return Dc[a](...Ac);
}, emscripten_resize_heap:a => {
  var b = J.length;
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
      d = Da.buffer.byteLength;
      try {
        Da.grow((f - d + 65535) / 65536 | 0);
        Ca();
        var g = 1;
        break a;
      } catch (h) {
        u(`growMemory: Attempted to grow heap from ${d} bytes to ${f} bytes, but got error: ${h}`);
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
  w("fd_close called without SYSCALLS_REQUIRE_FILESYSTEM");
}, fd_seek:function() {
  return 70;
}, fd_write:(a, b, c, d) => {
  for (var e = 0, f = 0; f < c; f++) {
    var g = B[b >> 2], h = B[b + 4 >> 2];
    b += 8;
    for (var k = 0; k < h; k++) {
      var n = a, m = J[g + k], q = Bc[n];
      l(q);
      m && m !== 10 ? q.push(m) : ((n === 1 ? ma : u)(cb(q)), q.length = 0);
    }
    e += h;
  }
  B[d >> 2] = e;
  return 0;
}, invoke_dd:Ic, invoke_di:Jc, invoke_diii:Kc, invoke_diiid:Lc, invoke_diiiii:Mc, invoke_i:Nc, invoke_id:Oc, invoke_ii:Pc, invoke_iii:Qc, invoke_iiii:Rc, invoke_iiiiddi:Sc, invoke_iiiidi:Tc, invoke_iiiii:Uc, invoke_iiiiiii:Vc, invoke_v:Wc, invoke_vi:Xc, invoke_vidd:Yc, invoke_vidddi:Zc, invoke_vidi:$c, invoke_vii:ad, invoke_viii:bd, invoke_viiii:cd, invoke_viiiii:dd, invoke_viiiiiiii:ed};
function Qc(a, b, c) {
  var d = A();
  try {
    return V(a)(b, c);
  } catch (e) {
    D(d);
    if (!(e instanceof z)) {
      throw e;
    }
    Z(1, 0);
  }
}
function Rc(a, b, c, d) {
  var e = A();
  try {
    return V(a)(b, c, d);
  } catch (f) {
    D(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function cd(a, b, c, d, e) {
  var f = A();
  try {
    V(a)(b, c, d, e);
  } catch (g) {
    D(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Mc(a, b, c, d, e, f) {
  var g = A();
  try {
    return V(a)(b, c, d, e, f);
  } catch (h) {
    D(g);
    if (!(h instanceof z)) {
      throw h;
    }
    Z(1, 0);
  }
}
function Xc(a, b) {
  var c = A();
  try {
    V(a)(b);
  } catch (d) {
    D(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function ad(a, b, c) {
  var d = A();
  try {
    V(a)(b, c);
  } catch (e) {
    D(d);
    if (!(e instanceof z)) {
      throw e;
    }
    Z(1, 0);
  }
}
function bd(a, b, c, d) {
  var e = A();
  try {
    V(a)(b, c, d);
  } catch (f) {
    D(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function Pc(a, b) {
  var c = A();
  try {
    return V(a)(b);
  } catch (d) {
    D(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Vc(a, b, c, d, e, f, g) {
  var h = A();
  try {
    return V(a)(b, c, d, e, f, g);
  } catch (k) {
    D(h);
    if (!(k instanceof z)) {
      throw k;
    }
    Z(1, 0);
  }
}
function Nc(a) {
  var b = A();
  try {
    return V(a)();
  } catch (c) {
    D(b);
    if (!(c instanceof z)) {
      throw c;
    }
    Z(1, 0);
  }
}
function Wc(a) {
  var b = A();
  try {
    V(a)();
  } catch (c) {
    D(b);
    if (!(c instanceof z)) {
      throw c;
    }
    Z(1, 0);
  }
}
function Sc(a, b, c, d, e, f, g) {
  var h = A();
  try {
    return V(a)(b, c, d, e, f, g);
  } catch (k) {
    D(h);
    if (!(k instanceof z)) {
      throw k;
    }
    Z(1, 0);
  }
}
function ed(a, b, c, d, e, f, g, h, k) {
  var n = A();
  try {
    V(a)(b, c, d, e, f, g, h, k);
  } catch (m) {
    D(n);
    if (!(m instanceof z)) {
      throw m;
    }
    Z(1, 0);
  }
}
function $c(a, b, c, d) {
  var e = A();
  try {
    V(a)(b, c, d);
  } catch (f) {
    D(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function Zc(a, b, c, d, e, f) {
  var g = A();
  try {
    V(a)(b, c, d, e, f);
  } catch (h) {
    D(g);
    if (!(h instanceof z)) {
      throw h;
    }
    Z(1, 0);
  }
}
function Tc(a, b, c, d, e, f) {
  var g = A();
  try {
    return V(a)(b, c, d, e, f);
  } catch (h) {
    D(g);
    if (!(h instanceof z)) {
      throw h;
    }
    Z(1, 0);
  }
}
function Yc(a, b, c, d) {
  var e = A();
  try {
    V(a)(b, c, d);
  } catch (f) {
    D(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
function dd(a, b, c, d, e, f) {
  var g = A();
  try {
    V(a)(b, c, d, e, f);
  } catch (h) {
    D(g);
    if (!(h instanceof z)) {
      throw h;
    }
    Z(1, 0);
  }
}
function Oc(a, b) {
  var c = A();
  try {
    return V(a)(b);
  } catch (d) {
    D(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Uc(a, b, c, d, e) {
  var f = A();
  try {
    return V(a)(b, c, d, e);
  } catch (g) {
    D(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Jc(a, b) {
  var c = A();
  try {
    return V(a)(b);
  } catch (d) {
    D(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Ic(a, b) {
  var c = A();
  try {
    return V(a)(b);
  } catch (d) {
    D(c);
    if (!(d instanceof z)) {
      throw d;
    }
    Z(1, 0);
  }
}
function Lc(a, b, c, d, e) {
  var f = A();
  try {
    return V(a)(b, c, d, e);
  } catch (g) {
    D(f);
    if (!(g instanceof z)) {
      throw g;
    }
    Z(1, 0);
  }
}
function Kc(a, b, c, d) {
  var e = A();
  try {
    return V(a)(b, c, d);
  } catch (f) {
    D(e);
    if (!(f instanceof z)) {
      throw f;
    }
    Z(1, 0);
  }
}
var gd, hd;
hd = await (async function() {
  function a(f) {
    f = hd = f.exports;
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
    ra = L("free", f.free, 1);
    Ec = L("malloc", f.malloc, 1);
    Wb = L("__getTypeName", f.__getTypeName, 1);
    L("fflush", f.fflush, 1);
    xa = f.emscripten_stack_get_end;
    Z = L("setThrew", f.setThrew, 2);
    ib = L("_emscripten_tempret_set", f._emscripten_tempret_set, 1);
    Fc = f.emscripten_stack_init;
    D = f._emscripten_stack_restore;
    pa = f._emscripten_stack_alloc;
    A = f.emscripten_stack_get_current;
    Gc = L("__cxa_increment_exception_refcount", f.__cxa_increment_exception_refcount, 1);
    L("__cxa_decrement_exception_refcount", f.__cxa_decrement_exception_refcount, 1);
    qa = L("__get_exception_message", f.__get_exception_message, 3);
    jb = L("__cxa_can_catch", f.__cxa_can_catch, 3);
    Hc = L("__cxa_get_exception_ptr", f.__cxa_get_exception_ptr, 1);
    Da = f.memory;
    Pb = f.__indirect_function_table;
    Ca();
    return hd;
  }
  var b = Module, c = {env:fd, wasi_snapshot_preview1:fd}, d = Module.instantiateWasm;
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
  Qa ??= Module.locateFile ? Module.locateFile ? Module.locateFile("openpave.wasm", ha) : ha + "openpave.wasm" : (new URL("openpave.wasm", import.meta.url)).href;
  var e = await Ta(c);
  l(Module === b, "the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?");
  b = null;
  return a(e.instance);
}());
await (async function() {
  l(!gd);
  gd = !0;
  Fc();
  wa();
  La();
  var a = Module.setStatus;
  a && (a("Running..."), await new Promise(b => setTimeout(b, 1)), setTimeout(a, 1, ""));
  na || (l(!Ba), Ba = !0, za(), hd.__wasm_call_ctors(), za(), Module.onRuntimeInitialized?.(), ua("onRuntimeInitialized"), l(!Module._main, 'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'), Na());
}());
for (let a of Object.keys(Module)) {
  a in moduleArg || Object.defineProperty(moduleArg, a, {configurable:!0, get() {
    w(`Access to module property ('${a}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`);
  }});
}



  return Module;
}

// Export using a UMD style export, or ES6 exports if selected
export default OP;

