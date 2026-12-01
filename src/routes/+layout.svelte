<script>
	import favicon from "$lib/assets/icons/favicon.svg";
	import "../app.css";
	import Header from "$lib/components/organisms/Header.svelte";
	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<Header />
<main>
	{@render children()}
</main>

<style>
	main {
		container-type: inline-size;
	}
</style>
