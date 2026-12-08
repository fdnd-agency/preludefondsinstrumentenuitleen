<script>
    import InputText from "../atoms/InputText.svelte";
    import InputTextArea from "../atoms/InputTextArea.svelte";
    import InputSelect from "../atoms/InputSelect.svelte";
    let { instrument, instruments } = $props();
</script>



<form method="post" action="?/edit">
    <input type="hidden" name="id" value={instrument.id} />

    <InputText
        name="name"
        label="Naam instrument"
        placeholder="Naam instrument"
        value={instrument.name}
        required
    />

    <InputSelect
        name="instrument"
        label="Type"
        options={instruments}
        value={instrument.instrument}
        defaultValue="Kies een soort instrument"
        required
    />

    <InputText
        name="property"
        label="Eigendom"
        placeholder="Van wie is het instrument?"
        value={instrument.property}
    />

    <InputText
        name="storage_room"
        label="Bergplaats"
        placeholder="Waar is het opgeslagen?"
        value={instrument.storage_room}
        required
    />
    <InputText
        name="brand"
        label="Merk instrument"
        placeholder="merk van het instrument"
        value={instrument.brand}
    />
    <InputTextArea
        name="details"
        label="details"
        placeholder="details over het instrument"
        value={instrument.details}
    />

    <!-- TBA new photo for the instrument -->

    <button type="submit" class="primary button">aanpassen</button>
</form>

<style>
    form {
        display: flex;
        flex-direction: column;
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
