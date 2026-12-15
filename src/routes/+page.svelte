<script>
  import Filtered from "$lib/components/organisms/FilterInstruments.svelte";
  import InstrumentTable from "$lib/components/organisms/InstrumentTable.svelte";
  import checkIcon from "$lib/assets/icons/check-circle.svg";
  import notDisturnIcon from "$lib/assets/icons/do_not_disturb_on.svg";
  import alertIcon from "$lib/assets/icons/alert-triangle.svg";
  import arrowicon from "$lib/assets/icons/arrow.svg";
  import SearchBar from "$lib/components/molecules/SearchBar.svelte";

  let { data } = $props();

  let selectedStatus = $state("");

  const FilteredInstruments = $derived(
    data.instruments.filter(
      ({ status }) => selectedStatus === "" || status === selectedStatus,
    ),
  );
</script>

<svelte:head>
  <title>Overzicht Instrumenten | Preludefonds</title>
  <meta
    name="description"
    content="Bekijk de status en details van alle instrumenten die je kunt lenen bij het Preludefonds."
  />
</svelte:head>

<SearchBar waarde={data.q} />

<Filtered bind:selectedStatus />

<InstrumentTable instruments={FilteredInstruments} />
