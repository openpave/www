<script lang="ts">
	import { Accordion as AccordionPrimitive } from "bits-ui";
	import { cn, type WithoutChild } from "#lib/utils.js";

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<AccordionPrimitive.ContentProps> = $props();
</script>

<!--
	The content stays mounted while its item is closed (it is only hidden), so
	forms inside a collapsed section keep their state.
-->
<AccordionPrimitive.Content
	bind:ref
	data-slot="accordion-content"
	class="data-open:animate-accordion-down data-closed:animate-accordion-up text-sm overflow-hidden"
	{...restProps}
>
	<div class={cn("p-4 md:pb-6", className)}>
		{@render children?.()}
	</div>
</AccordionPrimitive.Content>
