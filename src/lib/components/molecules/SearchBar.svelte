<script>
  import { goto } from "$app/navigation";

  let { waarde = "" } = $props();

  let timer;

  function onInput(e) {
    clearTimeout(timer);
    const term = e.currentTarget.value;

    timer = setTimeout(() => {
      goto(`?q=${encodeURIComponent(term)}`, {
        keepFocus: true,
        replaceState: true,
        noScroll: true,
      });
    }, 500);
  }
</script>

<h1>Overzicht Instrumenten</h1>
<p>Bekijk de status en details van alle instrumenten in het systeem</p>

<div>
  <form method="GET" role="search">
    <button type="submit" aria-label="Zoeken">
      <svg
        height="40px"
        width="40px"
        version="1.1"
        id="Layer_1"
        xmlns="http://www.w3.org/2000/svg"
        xmlns:xlink="http://www.w3.org/1999/xlink"
        viewBox="0 0 50 50"
        enable-background="new 0 0 50 50"
        xml:space="preserve"
      >
        <path
          fill="currentColor"
          d="M20.745,32.62c2.883,0,5.606-1.022,7.773-2.881L39.052,40.3c0.195,0.196,0.452,0.294,0.708,0.294
                c0.255,0,0.511-0.097,0.706-0.292c0.391-0.39,0.392-1.023,0.002-1.414L29.925,28.319c3.947-4.714,3.717-11.773-0.705-16.205
                c-2.264-2.27-5.274-3.52-8.476-3.52s-6.212,1.25-8.476,3.52c-4.671,4.683-4.671,12.304,0,16.987
                C14.533,31.37,17.543,32.62,20.745,32.62z M13.685,13.526c1.886-1.891,4.393-2.932,7.06-2.932s5.174,1.041,7.06,2.932
                c3.895,3.905,3.895,10.258,0,14.163c-1.886,1.891-4.393,2.932-7.06,2.932s-5.174-1.041-7.06-2.932
                C9.791,23.784,9.791,17.431,13.685,13.526z"
        />
      </svg>
    </button>
    <label for="search" class="sr-only"></label>
    <input
      name="q"
      type="search"
      id="search"
      value={waarde}
      oninput={onInput}
      required
      placeholder="Zoek op naam, merk of Eigendom.."
    />
  </form>
</div>

<style>
  h1,
  p {
    margin: 10px;
  }
  div {
    display: flex;
    justify-content: end;
    align-items: end;
  }

  form {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    margin: var(--space-sm);
    padding: var(--space-sm) var(--space-sm);
    width: 395px;
    margin-right: var(--space-xl);
    border: 1px solid var(--primary-neutral);
    border-radius: var(--space-md);
    background: color-mix(in hsl, var(--primary-lightest) 40%, transparent);

    input {
      flex: 1;
      border: none;
      background: transparent;
      outline: none;
      font: inherit;
    }

    input:valid {
      border-radius: var(--space-sm);
      padding: var(--space-2xs) var(--space-2xs) var(--space-2xs)
        var(--space-xs);

      background-color: color-mix(
        in hsl,
        var(--primary-lightest) 35%,
        transparent
      );
    }

    button {
      display: flex;
      padding: 0;
      border: none;
      background: none;
      cursor: pointer;
    }

    &:focus-within {
      box-shadow: 0 1px 8px var(--primary-neutral);
    }
  }
  svg {
    color: var(--primary-darkest);
    stroke: currentColor;
    stroke-width: 1.7;
  }
</style>
