<script>
  import Picture from "$lib/components/atoms/Picture.svelte";
  let { instrument } = $props();
</script>

<h1 style='view-transition-name: title-{instrument.key};'>{instrument.name}</h1>
<div class="container">
  <section>
    <h2 class={instrument.status?.toLowerCase().replace(" ", "-") ?? "Onbekend"}>
      {instrument.status ?? "Onbekend"}
    </h2>

    {#if instrument.status === "Uitgeleend"}
      <dl>
        <div>
          <dt>Uitgeleend sinds:</dt>
          <dd>
            {new Date(instrument.rented_from).toLocaleDateString("nl-NL", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </dd>
        </div>
        <div>
          <dt>Uitgeleend door:</dt>
          <dd>
            {instrument.student_name ?? "Niet bekend"}
          </dd>
        </div>
      </dl>
    {/if}
    <dl>
      <div>
        <dt>Bergplaats:</dt>
        <dd>
          {instrument.storage_room ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt>Eigendom:</dt>
        <dd>
          {instrument.property ?? "Niet bekend"}
        </dd>
      </div>
    </dl>

    <div class="action-buttons">
      {#if instrument.status === "Uitgeleend"}
        <a href="/takeBack/{instrument.key}" class="button primary">Innemen</a>
      {:else if instrument.status === "Beschikbaar"}
        <a href="/loanOut/{instrument.key}" class="button primary">Uitlenen</a>
      {:else}
        <a href="#" class="button primary" inert>Onbeschikbaar</a>
      {/if}
      <a href="/damage/{instrument.key}" class="button danger">Schade melden</a>
    </div>

    <h3>Details</h3>

    <dl>
      <div>
        <dt>Type instrument:</dt>
        <dd>
          {instrument.instrument ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt>Serie nummer:</dt>
        <dd>
          {instrument.serial_number ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt>Merk:</dt>
        <dd>
          {instrument.brand ?? "Niet bekend"}
        </dd>
      </div>
    </dl>

    <a href="/edit/{instrument.key}" class="button secondary">Aanpassen</a>

    <Picture
      src={instrument.photo.id}
      width="450"
      height="450"
      alt={instrument.name}
    />
  </section>
</div>

<style>
  h1 {
    margin: 0 var(--space-xs);
    @container (min-width: 660px) {
      max-width: clamp(550px, 95%, 1200px);
      margin-inline: auto;
    }
  }

  .uitgeleend {
    color: var(--caution-neutral);
  }
  .in-reparatie {
    color: var(--tertiary-dark);
  }

  .beschikbaar {
    color: var(--positive-neutral);
  }

  .container {
    container: details / inline-size;
  }

  section {
    display: grid;
    margin: 0 var(--space-xs);
    gap: var(--space-2xs) 0;

    @container details (min-width: 660px) {
      grid-template-columns: 1fr 1fr;
      grid-template-rows: 0.25fr 0.3fr 0.3fr 0.5fr 0.25fr 0.5fr 0.25fr;
      gap: 0 var(--space-xs);
      max-width: clamp(550px, 95%, 1200px);
      height: 550px;
      justify-content: center;
      margin-inline: auto;
    }

    h2 {
      grid-row: 2;
      @container details (min-width: 660px) {
        grid-row: 1;
        grid-column: 2;
      }
    }

    dl {
      div {
        display: flex;
        gap: 0 var(--space-2xs);
        align-items: center;
      }
      dt {
        font-weight: bold;
      }
    }

    dl:first-of-type {
      @container details (min-width: 660px) {
        grid-column: 2;
        grid-row: 2;
      }
    }

    dl:nth-of-type(2) {
      @container details (min-width: 660px) {
        grid-column: 2;
        grid-row: 3;
      }
    }

    .action-buttons {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs) 0;

      @container details (min-width: 660px) {
        grid-column: 2;
        grid-row: 4;
      }
      a {
        width: 100%;
        @container details (min-width: 660px) {
          width: 250px;
        }
      }
    }

    h3 {
      @container details (min-width: 660px) {
        grid-column: 2;
        grid-row: 5;
        align-self: end;
      }
    }
    dl:last-of-type {
      @container details (min-width: 660px) {
        grid-column: 2;
        grid-row: 6;
      }
    }
    .button.secondary {
      width: 100%;
      @container details (min-width: 660px) {
        width: 250px;
        grid-column: 2;
        grid-row: 7;
      }
    }
    :global(picture) {
      grid-row: 1;
      height: 350px;
      @container details (min-width: 660px) {
        grid-column: 1 / auto;
        grid-row: 1/-1;
        height: 100%;
      }
    }
  }

  .button:hover,
  .button:focus {
    @container details (max-width: 660px) {
      scale: none;
    }
  }
</style>
