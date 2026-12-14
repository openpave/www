/*
 * The pages of the site. `route` is the route id, to tell which page is showing,
 * and `path` is what to pass to `resolve()`. The paths have a trailing slash, as
 * each page is served from its own directory.
 */

/** Where the site is published, for the addresses that have to be given in full. */
export const origin = 'https://openpave.org';

/** The calculators, which are laid out as an application with a sidebar. */
export const calculators = [
	{ route: '/let', path: 'let/', label: 'Layer Elastic' },
	{ route: '/manual', path: 'manual/', label: 'Manual<br>Back-calculation' },
	{ route: '/backcalc', path: 'backcalc/', label: 'Back-calculation' },
	{ route: '/dcp', path: 'dcp/', label: 'DCP Analysis' },
] as const;

/** The documentation for the library, in each of the languages it can be used from. */
export const docs = [
	{ route: '/docs', path: 'docs/', label: 'Overview' },
	{ route: '/docs/python', path: 'docs/python/', label: 'Python' },
	{ route: '/docs/matlab', path: 'docs/matlab/', label: 'MATLAB and Octave' },
	{ route: '/docs/excel', path: 'docs/excel/', label: 'Excel' },
	{ route: '/docs/csharp', path: 'docs/csharp/', label: 'C#' },
	{ route: '/docs/java', path: 'docs/java/', label: 'Java' },
	{ route: '/docs/node', path: 'docs/node/', label: 'Node.js' },
	{ route: '/docs/wasm', path: 'docs/wasm/', label: 'WebAssembly' },
	{ route: '/docs/c', path: 'docs/c/', label: 'C API' },
] as const;

/** The pages about OpenPave.org itself. */
export const site = [
	{ route: '/', path: '/', label: 'Home' },
	{ route: '/downloads', path: 'downloads/', label: 'Downloads' },
	{ route: '/about', path: 'about/', label: 'About' },
	{ route: '/license', path: 'license/', label: 'License' },
] as const;

/** The parts of the site whose pages have a sidebar to move between them. */
export const sections = [
	{ title: 'Calculators', links: calculators },
	{ title: 'Documentation', links: docs },
] as const;

/** The section that a page belongs to, if it is in one. */
export const sectionOf = (route: string | null) =>
	sections.find((s) => s.links.some((l) => l.route === route)) ?? null;
