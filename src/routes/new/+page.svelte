<script>
    import InstrumentNew from "$lib/components/organisms/InstrumentNew.svelte";

    let { data, form } = $props();
</script>

<main>
    <InstrumentNew {data} {form} />
</main>

<style>
    main {
        display: grid;
        margin: 0 var(--space-xs);
        gap: var(--space-2xs) 0;
    }
</style>