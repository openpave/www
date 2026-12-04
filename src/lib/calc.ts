import type { OpenPave } from '#lib/openpave.js';
import type { LoadType } from '#lib/stores.ts';

/**
 * Wrap `fn` so that it only runs once calls have stopped arriving for `wait`
 * milliseconds. Each call returns a promise for the eventual result; promises
 * from calls that were superseded never settle.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debouncePromise<T extends (...args: any[]) => any>(fn: T, wait: number) {
	let cancel = () => {};
	type ReturnT = Awaited<ReturnType<T>>;
	return (...args: Parameters<T>): Promise<ReturnT> => {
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
}

/**
 * Add the loads to an OpenPave system (`LEsystem` or `LEbackcalc`). Each load is
 * defined by two of force, pressure and radius; `c` names the one that was
 * computed from the other two, which is passed as zero.
 */
export function addLoads(openpave: OpenPave, system: OpenPave, loads: LoadType[]) {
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
