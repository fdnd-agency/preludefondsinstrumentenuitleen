<script>
  import checkIcon from "$lib/assets/icons/check-circle.svg";
  import notDisturnIcon from "$lib/assets/icons/do_not_disturb_on.svg";
  import alertIcon from "$lib/assets/icons/alert-triangle.svg";

  import StatusBadge from "$lib/components/atoms/StatusBadge.svelte";
  let { instruments } = $props();
</script>

<div class="table-instrument">
  <table>
    <thead>
      <tr>
        <th scope="col">Status</th>
        <th scope="col">Instrument</th>
        <th scope="col">Merk</th>
        <th scope="col">Eigendom van</th>
      </tr>
    </thead>

    <tbody>
      {#each instruments as { key, status, instrument, brand, property } (key)}
        <tr>
          <td><StatusBadge {status} /></td>
          <td><a href="/details/{key}">{instrument ?? "onbekend"}</a></td>
          <td>{brand ?? "onbekend"}</td>
          <td>{property ?? "onbekend"}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<style>
  .table-instrument {
    container-type: inline-size;
    width: 100%;
  }

  table {
    margin-inline: auto;
    border-collapse: collapse;
    border: var(--space-3xs) solid
      color-mix(in hsl, var(--primary-lighter) 20%, transparent);

    thead {
      background-color: color-mix(
        in hsl,
        var(--primary-lighter) 20%,
        transparent
      );
      border-radius: var(--space-md);
    }

    tr {
      position: relative;
      border: var(--space-sm) var(--primary-lighter);
      transition: 0.3s ease-out;
    }
    tr:has(a:hover) {
      transform: translateY(calc(var(--space-2xs) * -1));
    }

    th:first-of-type {
      border-radius: var(--space-sm) 0 0 var(--space-sm);
    }

    th:last-of-type {
      border-radius: 0 var(--space-sm) var(--space-sm) 0;
    }

    tr:nth-of-type(even) {
      background-color: color-mix(
        in hsl,
        var(--primary-lighter) 20%,
        transparent
      );
    }

    th {
      padding: var(--space-md);
      text-align: center;
    }

    td {
      padding: var(--space-sm);
      text-align: center;
    }

    th:nth-of-type(n + 3),
    td:nth-of-type(n + 3) {
      display: none;

      @container (min-width: 690px) {
        display: table-cell;
      }
    }
  }

  a {
    text-decoration: none;
    color: var(--neutral-darkest);

    &:focus {
      outline: none;

      &::after {
        outline: var(--space-3xs) solid var(--primary-neutral);
      }
    }

    &::after {
      position: absolute;
      inset: 0;
      content: "";
    }
  }
</style>
