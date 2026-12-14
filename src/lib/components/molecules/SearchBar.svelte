<script>
  // goto is de SvelteKit-functie om naar een andere URL te navigeren,
  // zonder dat de hele pagina opnieuw geladen wordt
  import { goto } from "$app/navigation";

  // $props() haalt de waarden op die de parent-component meegeeft.
  // waarde is de huidige zoekterm
  let { waarde = "" } = $props();

  // Hier bewaren we het ID van de timeout (zie debounce hieronder)
  let timer;

  // Wordt aangeroepen bij elke toetsaanslag in het zoekveld
  function onInput(e) {
    // Zet de vorige timer stil. Zo wordt er alleen gezocht
    // als de gebruiker even stopt met typen (dit heet "debounce")
    clearTimeout(timer);

    // e.currentTarget is het input-element waar de listener aan hangt;
    // .value is de tekst die de gebruiker heeft ingetypt
    const term = e.currentTarget.value;

    // Wacht 500ms voordat we echt zoeken. Typt de gebruiker binnen die tijd
    // nog een letter, dan wordt deze timer hierboven weer gewist.
    timer = setTimeout(() => {
      // Navigeer naar dezelfde pagina met ?q=zoekterm in de URL.
      // encodeURIComponent zorgt dat speciale tekens (spaties, &, ?) veilig in de URL komen.
      // Dit triggert in SvelteKit je load-functie, die de gefilterde data ophaalt.
      goto(`?q=${encodeURIComponent(term)}`, {
        keepFocus: true, // focus blijft in het zoekveld, zodat je door kunt typen
        replaceState: true, // vervangt de huidige history-entry i.p.v. een nieuwe toe te voegen,
        // zodat de terug-knop niet door elke letter heen hoeft
        noScroll: true, // pagina scrolt niet naar boven bij het navigeren
      });
    }, 500);
  }
</script>

<h1>Overzicht Instrumenten</h1>
<p>Bekijk de status en details van alle instrumenten in het systeem</p>

<div>
  <!-- method="GET": bij submit komt de zoekterm als ?q=... in de URL.
       Dit werkt ook zonder JavaScript
       role="search" vertelt screenreaders dat dit een zoekgebied is. -->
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
      value={waarde}
      oninput={onInput}
      required
      placeholder="Zoek op naam, merk of Eigendom.."
    />
    <!-- Uitleg van de attributen hierboven:
         name="q"       -> de naam van de parameter in de URL (?q=...)
         type="search"  -> browser toont o.a. een wis-kruisje en gebruikt zoek-semantiek
         value={waarde} -> vult het veld met de huidige zoekterm, zodat die zichtbaar blijft na het laden
         oninput        -> Svelte 5 syntax voor het input-event; roept onInput aan bij elke wijziging
         required       -> veld mag niet leeg zijn bij submit; zorgt ook voor de :valid styling in de CSS -->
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
    /* color-mix mengt 40% van de kleur met transparant: een lichte, doorzichtige achtergrond */
    background: color-mix(in hsl, var(--primary-lightest) 40%, transparent);

    input {
      flex: 1; /* input neemt alle overgebleven ruimte in */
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
      cursor: pointer; /* handje bij hover */
    }

    &:focus-within {
      box-shadow: 0 1px 8px var(--primary-neutral);
    }
  }

  svg {
    color: var(--primary-darkest); /* currentColor in het pad pakt deze kleur */
    stroke: currentColor; /* rand om het pad in dezelfde kleur */
    stroke-width: 1.7; /* maakt het icoon iets dikker */
  }
</style>
