import type { OpenPave } from '#lib/openpave.js';
import type { Layer, Load } from '#lib/model.ts';

/**
 * Wrap `fn` so that it only runs once calls have stopped arriving for `wait`
 * milliseconds. Each call returns a promise for the eventual result; promises
 * from calls that were superseded, or cancelled with `cancel()`, never settle.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debouncePromise<T extends (...args: any[]) => any>(fn: T, wait: number) {
	let cancel = () => {};
	type ReturnT = Awaited<ReturnType<T>>;
	const debounced = (...args: Parameters<T>): Promise<ReturnT> => {
		cancel();
		return new Promise((resolve, reject) => {
			const timer = setTimeout(() => {
				try {
					resolve(fn(...args));
				} catch (err) {
					reject(err);
				}
			}, wait);
			cancel = () => {
				clearTimeout(timer);
			};
		});
	};
	/** Drop the call that is waiting to run, if there is one. */
	debounced.cancel = () => cancel();
	return debounced;
}

/**
 * Add the loads to an OpenPave system (`LEsystem` or `LEbackcalc`). Each load is
 * defined by two of force, pressure and radius; `c` names the one that was
 * computed from the other two, which is passed as zero.
 */
export function addLoads(openpave: OpenPave, system: OpenPave, loads: Load[]) {
	for (const l of loads) {
		const p = new openpave.point2d(l.x, l.y);
		switch (l.c) {
			default:
			case 'l':
				system.addload(p, 0.0, l.p, l.a);
				break;
			case 'p':
				system.addload(p, 1e6 * l.l, 0.0, l.a);
				break;
			case 'a':
				system.addload(p, 1e6 * l.l, l.p, 0.0);
				break;
		}
		p.delete();
	}
}

/** Add the layers to an OpenPave system (`LEsystem` or `LEbackcalc`). */
export function addLayers(system: OpenPave, layers: Layer[]) {
	for (const l of layers) {
		system.addlayer(l.t, 1000 * l.e /* MPa to kPa */, l.v, l.s);
	}
}
