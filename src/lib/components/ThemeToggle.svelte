<script lang="ts">
	import { cn } from '#lib/utils.js';
	import { Moon, Sun } from '@lucide/svelte';

	let { class: className }: { class?: string } = $props();

	// The initial class is set in app.html, before first paint
	function toggle() {
		const root = document.documentElement;
		const theme = root.classList.toggle('dark') ? 'dark' : 'light';
		root.dataset.theme = theme;
		try {
			localStorage.setItem('theme', theme);
		} catch {
			// storage can be blocked; the toggle still applies to this visit
		}
	}
</script>

<button
	type="button"
	class={cn(
		'text-muted-foreground hover:bg-accent hover:text-foreground rounded-md p-2 transition-colors',
		className
	)}
	onclick={toggle}
	aria-label="Toggle light or dark mode"
	title="Toggle light or dark mode"
>
	<Sun class="hidden size-5 dark:block" />
	<Moon class="size-5 dark:hidden" />
</button>
