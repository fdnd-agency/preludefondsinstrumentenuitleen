<script>
  import Filters from "$lib/components/organisms/FilterInstruments.svelte";
  import InstrumentTable from "$lib/components/organisms/InstrumentTable.svelte";
  import checkIcon from "$lib/assets/icons/check-circle.svg";
  import notDisturnIcon from "$lib/assets/icons/do_not_disturb_on.svg";
  import alertIcon from "$lib/assets/icons/alert-triangle.svg";
  import arrowicon from "$lib/assets/icons/arrow.svg";

  let { data } = $props();

  let selectedStatus = $state("");

  const filteredInstruments = $derived(
    data.instruments.filter(
      ({ status }) => selectedStatus === "" || status === selectedStatus,
    ),
  );
</script>

<div class="page">
  <header>
    <Filters bind:selectedStatus />
  </header>

    <section class="table-instrument">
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
          {#each filteredInstrument as item}
            <tr>
              <td>
                {#if item.status === "Beschikbaar"}
                  <div class="status available">
                    <img src={checkIcon} alt="" />
                    {item.status}
                  </div>
                {:else if item.status === "Uitgeleend"}
                  <div class="status on-loan">
                    <img src={notDisturnIcon} alt="" />
                    {item.status}
                  </div>
                {:else if item.status === "In Reperatie"}
                  <div class="status repair">
                    <img src={alertIcon} alt="" />
                    {item.status}
                  </div>
                {:else}
                  <div class="status unknown">
                    <em>Niet beschikbaar</em>
                  </div>
                {/if}
              </td>
              <td>
                <a href="/details/{item.key}">
                  {item.instrument ?? "onbekend"}
                </a>
              </td>

              <td>
                {item.brand ?? "onbekend"}
              </td>

              <td>
                {item.property ?? "onbekend"}
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
    </section>
</div>

<style>
  main {
    display: flex;
    justify-content: center;
    align-items: center;
  }
</style>
