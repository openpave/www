/** @type {import("prettier").Config} */
const config = {
	useTabs: true,
	tabWidth: 4,
	semi: true,
	singleQuote: true,
	trailingComma: 'all',
	printWidth: 100,
	bracketSameLine: false,
	svelteSortOrder: 'options-scripts-markup-styles',
	svelteAllowShorthand: false,
	svelteIndentScriptAndStyle: false,
	plugins: ['prettier-plugin-svelte', 'prettier-plugin-tailwindcss'],
	overrides: [{ files: '*.svelte', options: { parser: 'svelte' } }],
	tailwindStylesheet: './src/app.css',
};

export default config;
