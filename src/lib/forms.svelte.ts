import type * as z from 'zod';
import { browser } from '$app/env';

/**
 * Something the user is editing, checked against a schema as they type.
 *
 * `value` is plain reactive state for inputs to bind to. It is allowed to be
 * invalid (half-typed numbers, empty inputs); `data` is the same thing once it
 * satisfies the schema, and is `undefined` until then.
 */
export class Form<Value, Data = Value> {
	value = $state() as Value;
	readonly #schema: () => z.ZodType<Data>;
	readonly #result = $derived.by(() => this.#schema().safeParse($state.snapshot(this.value)));
	// the first problem found with each field, keyed by its path joined with dots
	readonly #errors = $derived.by(() => {
		const errors: Record<string, string> = {};
		for (const issue of this.#result.error?.issues ?? []) {
			errors[issue.path.join('.')] ??= issue.message;
		}
		return errors;
	});

	/**
	 * @param schema what valid data looks like. It is a function so that the rules
	 *   can depend on other state.
	 */
	constructor(schema: () => z.ZodType<Data>, initial: Value) {
		this.#schema = schema;
		this.value = initial;
	}

	get valid(): boolean {
		return this.#result.success;
	}

	/** The value, if it is valid. This is a new object whenever the value changes. */
	get data(): Data | undefined {
		return this.#result.data;
	}

	/** What is wrong with the field at this path, if anything. */
	error(...path: (string | number)[]): string | undefined {
		return this.#errors[path.join('.')];
	}
}

/**
 * A form whose value is kept in localStorage, so that it survives a reload and is
 * shared between pages. Only valid data is saved, and anything stored that is no
 * longer valid is replaced by `fallback`.
 */
export function persisted<Value, Data extends Value>(
	key: string,
	schema: () => z.ZodType<Data>,
	fallback: () => Value,
): Form<Value, Data> {
	let initial = fallback();
	if (browser) {
		try {
			const stored = schema().safeParse(JSON.parse(localStorage.getItem(key) ?? 'null'));
			if (stored.success) initial = stored.data;
		} catch {
			// not JSON; start again
		}
	}
	const form = new Form(schema, initial);
	if (browser) {
		// These forms live for as long as the page does, so the effect is never torn down.
		$effect.root(() => {
			$effect(() => {
				if (form.valid) localStorage.setItem(key, JSON.stringify(form.data));
			});
		});
	}
	return form;
}
