<script lang="ts">
	import Footer from '#lib/components/Footer.svelte';
	import Navbar from '#lib/components/Navbar.svelte';
	import { onNavigate } from '$app/navigation';
	import inter from '@fontsource-variable/inter/files/inter-latin-wght-normal.woff2?url';
	import sourceSerif from '@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2?url';
	import '../app.css';

	let { children } = $props();

	onNavigate((navigation) => {
		if (!document.startViewTransition) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});
</script>

<svelte:head>
	<!-- Fetch the two fonts early so text doesn't shift when they swap in -->
	{#each [inter, sourceSerif] as href (href)}
		<link rel="preload" as="font" type="font/woff2" {href} crossorigin="anonymous" />
	{/each}
	<meta property="og:site_name" content="Jason Kai" />
	<meta property="og:type" content="website" />
	<meta name="twitter:card" content="summary" />
</svelte:head>

<div class="flex min-h-screen flex-col">
	<div class="sticky top-0 z-10 backdrop-blur-lg" style="view-transition-name: navbar">
		<Navbar />
	</div>

	<main class="grow">
		{@render children()}
	</main>

	<Footer />
</div>
