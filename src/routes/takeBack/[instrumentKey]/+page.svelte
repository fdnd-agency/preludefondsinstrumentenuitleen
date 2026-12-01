<script>
    import LoanForm from "$lib/components/organisms/LoanForm.svelte";

    let { data } = $props();
    let instrument = $derived(data.instrument);
</script>

<section>
    <h1>{instrument.name} Innemen</h1>

    <LoanForm {instrument} action="takeBack" />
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
