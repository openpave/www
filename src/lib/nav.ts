/*
 * The pages of the site. `route` is the route id, to tell which page is showing,
 * and `path` is what to pass to `resolve()`. The paths have a trailing slash, as
 * each page is served from its own directory.
 */

/** The calculators, which are laid out as an application with a sidebar. */
export const calculators = [
	{ route: '/let', path: 'let/', label: 'Layer Elastic' },
	{ route: '/manual', path: 'manual/', label: 'Manual<br>Back-calculation' },
	{ route: '/backcalc', path: 'backcalc/', label: 'Back-calculation' },
] as const;

/** The pages about OpenPave.org itself. */
export const site = [
	{ route: '/', path: '/', label: 'Home' },
	{ route: '/downloads', path: 'downloads/', label: 'Downloads' },
	{ route: '/about', path: 'about/', label: 'About' },
	{ route: '/license', path: 'license/', label: 'License' },
] as const;

export const isCalculator = (route: string | null) => calculators.some((c) => c.route === route);
