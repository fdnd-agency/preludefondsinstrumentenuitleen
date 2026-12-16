<script>
  import checkIcon from "$lib/assets/icons/check-circle.svg";
  import notDisturbIcon from "$lib/assets/icons/do_not_disturb_on.svg";
  import alertIcon from "$lib/assets/icons/alert-triangle.svg";

  let { status } = $props();

  const statuses = {
    Beschikbaar: { className: "available", icon: checkIcon },
    Uitgeleend: { className: "on-loan", icon: notDisturbIcon },
    "In Reperatie": { className: "repair", icon: alertIcon },
  };

  const current = $derived(statuses[status]);
</script>

<div class="status {current?.className ?? 'unknown'}">
  {#if current}
    <img src={current.icon} alt="" />
    {status}
  {:else}
    <em>Niet beschikbaar</em>
  {/if}
</div>

<style>
  .status {
    --_border-color: var(--neutral-mid-grey);
    --_background-color: var(--neutral-faint-grey);

    display: flex;
    justify-content: space-between;
    padding: var(--space-sm);
    border-radius: var(--space-md);
    background-color: var(--_background-color);

    &.available {
      --_background-color: var(--positive-lightest);
    }

    &.on-loan {
      --_background-color: var(--caution-lightest);
    }

    &.repair {
      --_background-color: var(--tertiary-lightest);
    }
  }
</style>
