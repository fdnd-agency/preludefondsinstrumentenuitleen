<script>
    import EditForm from "$lib/components/organisms/EditForm.svelte";
    let { data, form } = $props();
    let instrument = $derived(data.instrument);
    let instruments = $derived(data.instruments);
    let title = `edit ${instrument.name}`;
</script>

<svelte:head>
    <title>{title}</title>
</svelte:head>

<section>
    <h1>{instrument.name} aanpassen</h1>
    <EditForm {instrument} {instruments} {form}/>
</section>

<style>
    section {
        display: grid;
        margin: 0 var(--space-xs);
        gap: var(--space-2xs) 0;
        container-type: inline-size;
        h1 {
            margin: 0 var(--space-xs);
            text-align: center;
            @container (min-width: 660px) {
                max-width: clamp(550px, 95%, 1200px);
                margin-inline: auto;
            }
        }
    }
</style>
