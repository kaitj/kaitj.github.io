<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import logoSrc from '#lib/assets/images/logo.png?enhanced';
	import { cn } from '#lib/utils.js';
	import { Menu, X } from '@lucide/svelte';

	const tabs = [
		{ label: 'Home', href: '/' },
		{ label: 'Projects', href: '/projects' },
		{ label: 'Publications', href: '/publications' }
	];

	let menuOpen = $state(false);

	onNavigate(() => {
		menuOpen = false;
	});

	function linkClass(href: string, block = false) {
		const active = page.url.pathname === href;
		return cn(
			block && 'block',
			'rounded-md px-4 py-2 transition-colors',
			active
				? 'bg-primary text-primary-foreground'
				: 'text-muted-foreground hover:bg-accent hover:text-foreground'
		);
	}
</script>

<header class="bg-background/90">
	<div
		class="border-border relative container mx-auto flex max-w-5xl items-center justify-center border-b px-4 py-2 md:justify-between"
	>
		<!-- The home page already shows the name as its heading; the wrapper keeps the header height -->
		<div class="flex h-14 items-center">
			{#if page.url.pathname !== '/'}
				<a href="/" aria-label="Home">
					<enhanced:img src={logoSrc} alt="Jason Kai" class="h-14 w-auto invert dark:invert-0" />
				</a>
			{/if}
		</div>

		<ThemeToggle class="absolute left-4 md:hidden" />

		<button
			class={cn(
				'absolute right-4 rounded-md p-2 transition-colors md:hidden',
				menuOpen
					? 'bg-accent text-foreground'
					: 'text-muted-foreground hover:bg-accent hover:text-foreground'
			)}
			onclick={() => (menuOpen = !menuOpen)}
			aria-label="Toggle menu"
			aria-expanded={menuOpen}
			aria-controls="mobile-nav"
		>
			{#if menuOpen}
				<X class="size-5" />
			{:else}
				<Menu class="size-5" />
			{/if}
		</button>

		<nav class="hidden items-center gap-1 md:flex">
			{#each tabs as { label, href }}
				<a {href} class={linkClass(href)}>{label}</a>
			{/each}
			<ThemeToggle class="ml-2" />
		</nav>
	</div>

	{#if menuOpen}
		<nav id="mobile-nav" class="border-border border-t px-4 pb-3 text-center md:hidden">
			{#each tabs as { label, href }}
				<a {href} class={linkClass(href, true)}>{label}</a>
			{/each}
		</nav>
	{/if}
</header>
