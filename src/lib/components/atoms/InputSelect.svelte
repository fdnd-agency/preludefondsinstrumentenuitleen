<script>
  let {
    name,
    label,
    inputValue,
    options = [],
    required,
    disabled,
    defaultValue,
  } = $props();
</script>

<label>
  {label}
  {#if required}
    <span aria-hidden="true">*</span>
    <span class="sr-only">Dit veld is verplicht</span>
  {/if}
  <select {name} {required} {disabled}>
    <option inputValue="">--{defaultValue ?? "Kies een optie"}--</option>
    {#each options as option}
      {#if option == inputValue}
        <option value={option} selected>{option}</option>
      {:else}
        <option value={option}>{option}</option>
      {/if}
    {/each}
  </select>
</label>

<style>
  label {
    display: grid;
    grid-template-columns: min-content 1fr;
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-body-lg);
    text-wrap: nowrap;

    &:has(select:user-invalid) span::after {
      color: var(--caution-neutral);
      content: " Dit veld is verplicht";
      font-size: var(--font-size-body-md);
      line-height: var(--line-height-body);
      font-weight: var(--font-weight-regular);
    }

    select {
      font-size: var(--font-size-body-lg);
      padding: var(--space-md);
      border: solid var(--space-3xs) var(--primary-neutral);
      border-radius: var(--space-md);
      grid-column: 1/-1;
      background-color: var(--neutral-white);
      @media (prefers-reduced-motion: no-preference) {
        transition: ease-in-out 0.3s;
      }
      &:hover {
        cursor: pointer;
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
    }
  }
</style>
