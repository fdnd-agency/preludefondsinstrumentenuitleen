<script>
    import InputText from "$lib/components/atoms/InputText.svelte";
    import InputSelect from "$lib/components/molecules/InputSelect.svelte";

    let { data, form } = $props();

    $effect(() => {
        if (form?.success) {
            alert("Instrument opgeslagen!");
        }
    });
</script>

<h1>Instrument Toevoegen</h1>

<form method="POST">
    <InputText
        name="name"
        label="Naam instrument"
        placeholder="Naam instrument"
        required
    />

    <InputText
        name="serial_number"
        label="Serienummer"
        placeholder="Serienummer"
    />

    <InputSelect
        name="instrument"
        label="Type"
        options={data.instruments}
        required
    />

    <InputText
        name="brand"
        label="Merk"
        placeholder="Merk"
    />

    <InputText
        name="property"
        label="Eigendom van"
        placeholder="Cool of extern"
        value="Cool"
    />

    <button type="submit" class="primary button">
        Instrument toevoegen
    </button>
</form>

<style>
    h1 {
        margin: 0 var(--space-xs);
        text-align: center;
        @container (min-width: 660px) {
            max-width: clamp(550px, 95%, 1200px);
            margin-inline: auto;
        }
    }

    form {
        display: flex;
        flex-direction: column;
        flex-wrap: wrap;
        width: clamp(350px, 100%, 600px);
        justify-self: center;
        background-color: var(--primary-lightest);
        padding: var(--space-md);
        gap: var(--space-xs);
        border: solid var(--space-3xs) var(--primary-neutral);
        border-radius: var(--space-md);

        button {
            margin: 0 auto;
        }
    }
</style>