<script>
	import favicon from "$lib/assets/icons/favicon.svg";
	import "../app.css";
	import Header from "$lib/components/organisms/Header.svelte";
	import { onNavigate } from "$app/navigation";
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
