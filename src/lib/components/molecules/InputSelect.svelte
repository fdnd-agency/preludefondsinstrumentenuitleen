<script>
  let {
    name,
    label,
    options = [],
    required = false
  } = $props();
</script>

<label>
  <span>{label}</span>
  <select {name} {required}>
    {#each options as option}
      <option value={option}>{option}</option>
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
            &:focus {
                outline-offset: calc(var(--space-xs) * -1);
                outline: var(--space-3xs) solid var(--primary-neutral);
            }
        }
    }
</style>