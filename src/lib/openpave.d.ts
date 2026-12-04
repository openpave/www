// openpave.js is the Emscripten loader for openpave.wasm, built from
// https://github.com/openpave/src. The module it resolves to exposes the embind
// classes (LEsystem, LEbackcalc, point2d, point3d, pavedata, ...), which are not typed.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type OpenPave = any;
declare const OP: () => Promise<OpenPave>;
export default OP;
