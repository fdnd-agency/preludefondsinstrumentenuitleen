<script>
	import Home from "$lib/components/organisms/Home.svelte"

    let { data } = $props();
    const instruments = $derived(data.instruments);
</script>

<section>
	<Home {data}/>
</section>

<style>
    section{
		margin: 0;
		border: var(--space-md) solid var(--primary-lighter);
		border-radius: var(--space-md);
		color: var(--neutral-white);
		background-color: var(--primary-lightest);
		padding: var(--space-xl);
		min-height: 100vh;
		box-sizing: border-box;
		@container (min-width: 650px){
        	margin-left: 15vw;
        	margin-right: 15vw;
		}
    }
</style>