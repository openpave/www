import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteSitemap } from 'svelte-sitemap/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
			},
			// The site is deployed as plain static files: every route is prerendered.
			adapter: adapter({ fallback: '200.html' }),
			prerender: {
				handleHttpError: 'fail',
			},
			// The version names the service worker's cache and tells open pages that
			// there is a new deployment. Building the same commit again on GitHub
			// gives the same site; elsewhere each build is a new version.
			version: {
				name: process.env.GITHUB_SHA ?? Date.now().toString(),
			},
		}),
		svelteSitemap({
			domain: 'https://www.openpave.org',
			trailingSlashes: true,
			// not pages: the SPA fallback, and the redirects from the old PHP site
			ignore: ['200.html', '*.php.html'],
		}),
	],
	build: {
		sourcemap: 'hidden',
	},
});
