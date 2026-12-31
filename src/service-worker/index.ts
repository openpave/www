import { self } from '$app/service-worker';
import { version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { resolve } from '$app/paths';

// The service worker makes the calculators work offline: everything the site is
// made of is fetched when it is installed, and kept until the next deployment.
const CACHE = `cache${version}`;

// Files with a content hash in their name (the JS, CSS, fonts and WASM that Vite
// built). A given URL never changes, so these can always be served from the cache.
const IMMUTABLE = immutable.map((file) => resolve(file.path));

// Fetch them all up front, apart from source maps and the fonts that are not
// needed: the ones for scripts that the site does not use, and the older .woff
// copies, which no browser with a service worker asks for (those are still cached
// if a browser ever does ask for one). The names are like
// `fira-sans-latin-400-normal.<hash>.woff2`, and `latin-ext` is not `latin`.
const PRECACHE = IMMUTABLE.filter(
	(path) =>
		!path.endsWith('.map') &&
		!path.endsWith('.woff') &&
		(!path.endsWith('.woff2') || /-(latin|greek)-\d/.test(path)),
);

// Everything else: the contents of `static` and the prerendered pages. These are
// cached so that they are available offline, but the network is preferred so that
// a new deployment is picked up straight away.
// (The redirects from the old PHP site's URLs are not worth keeping.)
const PAGES = prerendered
	.map((page) => resolve(page.path))
	.filter((path) => !path.endsWith('.php'));
// (Nor are the downloads, which are no use to the site itself, or the settings for
// the web server, which it does not serve: one file that cannot be fetched would stop
// the service worker from being installed. Cloudflare reads _headers and _redirects
// and does not serve them.)
const ASSETS = assets
	.filter(
		(file) =>
			!file.path.startsWith('downloads/') &&
			!file.path.startsWith('.') &&
			!file.path.startsWith('_'),
	)
	.map((file) => resolve(file.path));

self.addEventListener('install', (event) => {
	async function addFilesToCache() {
		const cache = await caches.open(CACHE);
		await cache.addAll([...PRECACHE, ...ASSETS]);
		// How a page's URL maps to a file is up to the web server, so don't let one
		// that cannot be fetched stop the service worker from being installed.
		await Promise.allSettled(PAGES.map((path) => cache.add(path)));
		await self.skipWaiting();
	}

	event.waitUntil(addFilesToCache());
});

self.addEventListener('activate', (event) => {
	async function deleteOldCaches() {
		for (const key of await caches.keys()) {
			if (key !== CACHE) await caches.delete(key);
		}
		await self.clients.claim();
	}

	event.waitUntil(deleteOldCaches());
});

self.addEventListener('fetch', (event) => {
	if (event.request.method !== 'GET' || event.request.headers.has('range')) return;

	const url = new URL(event.request.url);
	// don't try to handle e.g. data: URIs
	if (!url.protocol.startsWith('http')) return;
	// Leave requests to anywhere else alone, such as the ones for the analytics: the
	// site does not need them offline, and they are not ours to answer.
	if (url.origin !== self.location.origin) return;

	async function respond() {
		const cache = await caches.open(CACHE);

		if (IMMUTABLE.includes(url.pathname)) {
			const response = await cache.match(url.pathname);
			if (response) return response;
		}

		// for everything else, try the network first...
		try {
			const response = await fetch(event.request);
			if (response.status === 200) {
				// ...keeping a copy for when we are offline...
				void cache.put(event.request, response.clone());
			}
			return response;
		} catch (error) {
			// ...and fall back to the copy if the network is not available
			const response = await cache.match(event.request);
			if (response) return response;
			throw error;
		}
	}

	event.respondWith(respond());
});
