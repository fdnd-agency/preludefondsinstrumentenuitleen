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
		border-radius: var(--space-md);
		color: var(--neutral-white);
		background-color: var(--neutral-faint-grey);
		padding: var(--space-xl);
		min-height: 100vh;
		box-sizing: border-box;
		@container (min-width: 650px){
        	margin-left: 15vw;
        	margin-right: 15vw;
		}
    }
</style>