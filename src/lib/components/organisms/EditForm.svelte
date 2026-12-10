<script>
    import InputText from "../atoms/InputText.svelte";
    import InputTextArea from "../atoms/InputTextArea.svelte";
    import InputSelect from "../atoms/InputSelect.svelte";
    import { enhance } from "$app/forms";
    let { instrument, instruments, form } = $props();
</script>

<form method="post" action="?/edit" use:enhance>
    <input type="hidden" name="id" value={instrument.id} />

    <InputText
        name="name"
        label="Naam instrument"
        placeholder="Naam instrument"
        inputValue={instrument.name}
        error={form}
        required
    />

    <InputSelect
        name="instrument"
        label="Type instrument"
        options={instruments}
        inputValue={instrument.instrument}
        defaultValue="Kies een soort instrument"
        required
    />

    <InputText
        name="property"
        label="Eigendom"
        placeholder="Van wie is het instrument?"
        inputValue={instrument.property}
        required
    />

    <InputText
        name="storage_room"
        label="Bergplaats"
        placeholder="Waar is het opgeslagen?"
        inputValue={instrument.storage_room}
        required
    />

    <InputText
        name="brand"
        label="Merk instrument"
        placeholder="Merk van het instrument"
        inputValue={instrument.brand}
    />

    <InputText
        name="serial_number"
        label="Serienummer"
        placeholder="Serienummer van het instrument"
        inputValue={instrument.brand}
    />

    <InputTextArea
        name="Details"
        label="Details"
        placeholder="Details over het instrument"
        inputValue={instrument.details}
    />

    <!-- TBA Foto input voor instrumenten -->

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
