<script>
	import favicon from "$lib/assets/icons/favicon.svg";
	import Header from "$lib/components/organisms/Header.svelte";
	import FlashMessage from "$lib/components/atoms/FlashMessage.svelte";
	import "../app.css";
	let { children, data } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<Header />

<main>
	<FlashMessage message={data.flash}/>
	{@render children()}
</main>

<style>
	main {
		container-type: inline-size;
	}
</style>
