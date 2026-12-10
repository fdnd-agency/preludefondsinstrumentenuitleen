<script>
    let {
        name,
        label,
        placeholder,
        required,
        inputValue = "",
        readonly,
        disabled,
        error,
    } = $props();
    let inputText = $state("");
    $effect(() => {
        inputText = inputValue;
    });
    let hasError = $derived(inputText === error?.value ? "true" : "false");
</script>

<label>
    {label}
    {#if required}
        <span class="required" aria-hidden="true">* </span>
        <span class="sr-only">Dit veld is verplicht</span>
    {/if}
    {#if error?.field == name}<span class="error">{error.error}</span>
    {/if}
    <input
        bind:value={inputText}
        type="text"
        {name}
        {placeholder}
        {required}
        {readonly}
        {disabled}
        data-error={hasError}
    />
</label>

<style>
    label {
        display: grid;
        grid-template-columns: min-content min-content 1fr;
        font-weight: var(--font-weight-bold);
        font-size: var(--font-size-body-lg);
        text-wrap: nowrap;
        &:has(input:user-invalid) .required::after {
            color: var(--caution-neutral);
            content: " Dit veld is verplicht";
            font-size: var(--font-size-body-md);
            line-height: var(--line-height-body);
            font-weight: var(--font-weight-regular);
        }
        .error {
            grid-column: 1/-1;
            grid-row: 2;
            color: var(--caution-neutral);
            font-size: var(--font-size-body-md);
            line-height: var(--line-height-body);
            font-weight: var(--font-weight-regular);
            text-wrap: wrap;
        }
        &:has(.error) input[data-error="true"] {
            border-color: var(--caution-neutral);
        }

        input {
            font-size: var(--font-size-body-lg);
            padding: var(--space-md);
            border: solid var(--space-3xs) var(--primary-neutral);
            border-radius: var(--space-md);
            grid-column: 1/-1;

            @media (prefers-reduced-motion: no-preference) {
                transition: ease-in-out 0.3s;
            }
            &:focus {
                outline-offset: calc(var(--space-xs) * -1);
                outline: var(--space-3xs) solid var(--primary-neutral);
            }
            &:user-invalid {
                border-color: var(--caution-neutral);
            }
            &:user-valid {
                border-color: var(--positive-neutral);
            }
            &:read-only {
                background-color: var(--neutral-light-grey);
            }
        }
    }
</style>
