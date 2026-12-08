<script lang="ts">
/*
 * A block of example code on a documentation page. The code is passed as a string
 * so that its braces and angle brackets do not have to be escaped in the markup.
 */
let { code }: { code: string } = $props();
</script>

<pre><code>{code.replace(/^\n+|\s+$/g, '')}</code></pre>
