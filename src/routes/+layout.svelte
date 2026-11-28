<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';
	import "../app.css"

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<section class="layout-container" >
		{@render children()}
</section>


<style>
	.layout-container {
		width: 100vw;
        height: 100vh;
	}
</style>