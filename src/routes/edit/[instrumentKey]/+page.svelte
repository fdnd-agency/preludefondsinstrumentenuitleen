<script>
    let { data } = $props();
    let instrument = $derived(data.instrument);
        let title=`edit ${instrument.name}`        
</script>

<svelte:head>
    <title>{title}</title>
</svelte:head>