<script>
  import Filtered from "$lib/components/organisms/FilterInstruments.svelte";
  import InstrumentTable from "$lib/components/organisms/InstrumentTable.svelte";
  import checkIcon from "$lib/assets/icons/check-circle.svg";
  import notDisturnIcon from "$lib/assets/icons/do_not_disturb_on.svg";
  import alertIcon from "$lib/assets/icons/alert-triangle.svg";
  import arrowicon from "$lib/assets/icons/arrow.svg";

  let { data } = $props();
  let selectedStatus = $state("");

  const FilteredInstruments = $derived(
    data.instruments.filter(
      ({ status }) => selectedStatus === "" || status === selectedStatus,
    ),
  );
</script>

<span id="page-top"></span>
<Filtered bind:selectedStatus />
<InstrumentTable instruments={FilteredInstruments} />

<a href="#page-top">
  <span>⚙</span>
  <span>↑</span>
</a>

<style>
  #page-top {
    display: block;
    height: 0;
  }

  a {
    position: fixed;
    z-index: 9999;
    right: 1.5rem;
    bottom: 1.5rem;
    display: grid;
    place-items: center;
    width: 5.5rem;
    height: 5.5rem;
    border: 5px solid #d6a052;
    border-radius: 50%;
    color: #ffe0a0;
    background: radial-gradient(circle, #684522 45%, #24170d 47%);
    box-shadow: 0 0 0 5px #805327, 0 0 28px 8px #b77c3a;
    text-decoration: none;
  }

  a span:first-child {
    position: absolute;
    top: 0.35rem;
    left: 0.4rem;
    font-size: 2.8rem;
  }

  a span:last-child {
    position: relative;
    font: 700 2.5rem/1 system-ui, sans-serif;
  }

  a::before,
  a::after {
    position: absolute;
    top: -1rem;
    width: 0.7rem;
    height: 1.3rem;
    border: 2px solid #eee0c5;
    border-bottom: 0;
    border-radius: 50% 50% 0 0;
    content: "";
    opacity: 0;
  }

  @keyframes spin {
    to {
      rotate: 1800deg;
    }
  }

  @keyframes steam {
    25% {
      opacity: 0.8;
    }
    to {
      opacity: 0;
      transform: translateY(-30px) scale(1.4);
    }
  }

  @keyframes wobble {
    25% {
      rotate: 7deg;
      translate: 3px -4px;
    }
    50% {
      rotate: -7deg;
      translate: -3px 4px;
    }
    75% {
      rotate: 5deg;
      translate: 2px 2px;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    a::before,
    a::after {
      animation: steam 1.5s ease-out infinite;
    }

    a span:first-child {
      animation: spin 1s linear both;
    }

    @supports (animation-timeline: scroll(root block)) {
      a {
        animation: wobble 1s linear both;
        animation-timeline: scroll(root block);
        animation-range: 0% 100%;
      }

      a span:first-child {
        animation-timeline: scroll(root block);
        animation-range: 0% 100%;
      }
    }

    @supports (animation-delay: random(element-scoped, -1s, 0s)) {
      a::before,
      a::after {
        animation-delay: random(element-scoped, -1s, 0s);
      }
    }
  }
</style>