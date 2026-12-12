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
    right: 1.5rem;
    bottom: 1.5rem;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 5.5rem;
    height: 5.5rem;
    border: 5px solid #d6a052;
    border-radius: 500px;
    background: radial-gradient(circle, #684522 45%, #24170d 47%);
    box-shadow: 0 0 0 5px #805327, 0 0 28px 8px #b77c3a;
    text-decoration: none;
  }

  a span:first-child {
    position: absolute;
    top: 0.35rem;
    left: 0.4rem;
    font-size: 3rem;
    color: #9f8349;
  }

  a span:last-child {
    position: relative;
    font: bold 3rem system-ui, sans-serif;
    color:#f4b975;
  }

  a::before,
  a::after {
    position: absolute;
    top: -1rem;
    width: 1rem;
    height: 1rem;
    border: 3px solid #e9d09d;
    border-bottom: 0;
    border-radius: 50% 50% 0 0;
    opacity: 0;
    content: "";
  }

@media (prefers-reduced-motion: no-preference) {
  a::before,
  a::after {
    animation: steam 1.5s ease-out infinite;
  }

  a::before {
    left: 10%;
  }

  a::after {
    left: 70%;
  }

  a span:first-child {
    animation: spin 1s linear both;
  }

  @supports (animation-timeline: scroll()) {
    a {
      animation: wobble 1s linear both;
      animation-timeline: scroll();
      animation-range: 0% 100%;
    }

    a span:first-child {
      animation-timeline: scroll(root block);
      animation-range: 0% 100%;
    }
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
    transform: translateY(-40px) scale(1.4);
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

@supports (rotate: random(-9deg, 9deg)) {
  @keyframes wobble {
    25% {
      rotate: random(-20deg, 9deg);
      translate:
        random(-8px, 1px)
        random(-1px, 7px);
    }

    50% {
      rotate: random(-15deg, 15deg);
      translate:
        random(-4px, 3px)
        random(-3px, 8px);
    }

    75% {
      rotate: random(-10deg, 20deg);
      translate:
        random(-2px, 5px)
        random(2px, 10px);
    }
  }
    a::before {
      animation-delay: random(-1.5s, 0s);
      animation-duration: random(1.1s, 2.2s);
    }

    a::after {
      animation-delay: random(-1.5s, 0s);
      animation-duration: random(1.1s, 2.2s);
    }
  }
}
</style>