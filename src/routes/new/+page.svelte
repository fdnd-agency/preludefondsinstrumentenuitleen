<script>
    import InstrumentNew from "$lib/components/organisms/InstrumentNew.svelte";

    let { data, form } = $props();
</script>

<section>
    <InstrumentNew {data} {form} />
</section>

<style>
    section {
        display: grid;
        margin: 0 var(--space-xs);
        gap: var(--space-2xs) 0;
    }
</style>