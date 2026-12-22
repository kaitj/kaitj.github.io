<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';

	let {
		children,
		...rest
	}: Omit<HTMLAnchorAttributes, 'target' | 'rel' | 'children'> & { children: Snippet } = $props();
</script>

<a target="_blank" rel="noreferrer" {...rest}>
	{@render children()}
</a>
