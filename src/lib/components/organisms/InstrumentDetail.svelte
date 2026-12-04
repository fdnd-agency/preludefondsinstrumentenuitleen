<script>
  import Picture from "$lib/components/atoms/Picture.svelte";
  import gsap from "gsap";
  import { onMount } from "svelte";
  let { instrument } = $props();

  // gsap
  let titleAnimation;
  let buttonAnimation;
  let detailAnimation;
  let pictureAnimation;
  let detailItemAnimation;
  let gradientAnimation;
  let title;
  let checkbox;
  let detailSection;
  let gradient;
  let loanbutton;
  let damagebutton;
  let changebutton;
  let status;
  let detailPicture;

  onMount(() => {
    titleAnimation = gsap.to([title, status], {
      y: "random(-20, 20)",
      rotation: "random(-10, 10)",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "elastic(1, 0.3)",
      paused: true,
      repeatRefresh: true,
    });

    buttonAnimation = gsap.to([loanbutton, damagebutton, changebutton], {
      scale: "random(0.8, 1.5)",
      rotation: "random(-25, 25)",

      duration: 1,
      repeat: -1,
      yoyo: true,
      stagger: 0.3,
      ease: "elastic(1, 0.3)",
      paused: true,
      repeatRefresh: true,
      x: "random(-300, 300)",
      y: "random(-150, 150)",
    });

    detailAnimation = gsap.to(detailSection, {
      rotation: "random(-10, 10)",
      duration: 0.7,
      repeat: -1,
      yoyo: true,
      ease: "elastic(3, 0.3)",
      paused: true,
      repeatRefresh: true,
    });

    pictureAnimation = gsap.to(detailPicture, {
      rotation: "random(-25, 25)",
      scale: "random(.6, 1.2)",
      duration: 1,
      repeat: -1,
      yoyo: true,
      x: "random(-300, 300)",
      ease: "elastic(1, 0.3)",
      paused: true,
      repeatRefresh: true,
      skewX: "random(-100, 100)",
      skewY: "random(-100, 100)",
      cornerTopLeftShape: "random([scoop , notch])",
      cornerTopRightShape: "random([scoop , notch])",
      cornerBottomLeftShape: "random([scoop , notch])",
      cornerBottomRightShape: "random([scoop , notch])",

      borderTopLeftRadius: "random(0, 200)",
      borderTopRightRadius: "random(0, 200)",
      borderBottomLeftRadius: "random(0, 200)",
      borderBottomRightRadius: "random(0, 200)",
    });

    gradientAnimation = gsap.to(document.body, {
      backgroundPosition: "100% 100%",
      duration: 1,
      repeat: -1,
      yoyo: true,
      ease: "none",
      paused: true,
      "--color-1": "#ff6ec4",
      "--color-2": "#7873f5",
      "--color-3": "random([#00ffff, #ffff00, #4ade80])",
    });

    return () => {
      titleAnimation.kill();
      buttonAnimation.kill();
      detailAnimation.kill();
      pictureAnimation.kill();
      gradientAnimation.kill();
      detailItemAnimation?.kill();
    };
  });

  function startDetailItems() {
    const items = detailSection.querySelectorAll(".detail-item");

    detailItemAnimation?.kill();
    detailItemAnimation = gsap.context(() => {
      items.forEach((item) => {
        gsap.to(item, {
          scale: "random(0.8, 2)",
          x: "random(-300, 300)",
          y: "random(-150, 150)",
          duration: "random(0.6, 1.4)",
          delay: "random(0, 0.5)",
          repeat: -1,
          yoyo: true,
          ease: "elastic(1, 0.3)",
          repeatRefresh: true,
        });
      });
    }, detailSection);
  }

  function stopDetailItems() {
    const items = detailSection.querySelectorAll(".detail-item");

    detailItemAnimation?.kill();
    detailItemAnimation = gsap.to(items, {
      scale: 1,
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic(2, 0.4)",
      overwrite: true,
    });
  }

  function toggle() {
    const method = checkbox.checked ? "play" : "reverse";

    titleAnimation[method]();
    buttonAnimation[method]();
    detailAnimation[method]();
    pictureAnimation[method]();
    gradientAnimation[method]();

    if (checkbox.checked) {
      startDetailItems();
    } else {
      stopDetailItems();
    }
  }
</script>

<h1 bind:this={title}>{instrument.name}</h1>

<label class="slide-box">
  <input type="checkbox" bind:this={checkbox} onchange={toggle} />
</label>

<div class="container" bind:this={gradient}>
  <section bind:this={detailSection}>
    <h2
      bind:this={status}
      class={instrument.status?.toLowerCase().replace(" ", "-") ?? "Onbekend"}
    >
      {instrument.status ?? "Onbekend"}
    </h2>

    {#if instrument.status === "Uitgeleend"}
      <dl>
        <div>
          <dt class="detail-item">Uitgeleend sinds:</dt>
          <dd class="detail-item">
            {new Date(instrument.rented_from).toLocaleDateString("nl-NL", {
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </dd>
        </div>
        <div>
          <dt class="detail-item">Uitgeleend door:</dt>
          <dd class="detail-item">
            {instrument.student_name ?? "Niet bekend"}
          </dd>
        </div>
      </dl>
    {/if}
    <dl>
      <div>
        <dt class="detail-item">Bergplaats:</dt>
        <dd class="detail-item">
          {instrument.storage_room ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt class="detail-item">Eigendom:</dt>
        <dd class="detail-item">
          {instrument.property ?? "Niet bekend"}
        </dd>
      </div>
    </dl>

    <div class="action-buttons">
      {#if instrument.status === "Uitgeleend"}
        <a
          href="/takeBack/{instrument.key}"
          class="button primary"
          bind:this={loanbutton}
        >
          Innemen
        </a>
      {:else if instrument.status === "Beschikbaar"}
        <a
          href="/loanOut/{instrument.key}"
          class="button primary"
          bind:this={loanbutton}
        >
          Uitlenen
        </a>
      {:else}
        <a href="#" class="button primary" bind:this={loanbutton} inert>
          Onbeschikbaar
        </a>
      {/if}
      <a
        href="/damage/{instrument.key}"
        class="button danger"
        bind:this={damagebutton}
      >
        Schade melden
      </a>
    </div>

    <h3>Details</h3>

    <dl>
      <div>
        <dt class="detail-item">Type instrument:</dt>
        <dd class="detail-item">
          {instrument.instrument ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt class="detail-item">Serie nummer:</dt>
        <dd class="detail-item">
          {instrument.serial_number ?? "Niet bekend"}
        </dd>
      </div>
      <div>
        <dt class="detail-item">Merk:</dt>
        <dd class="detail-item">
          {instrument.brand ?? "Niet bekend"}
        </dd>
      </div>
    </dl>

    <a href="#" class="button secondary" bind:this={changebutton}>Aanpassen</a>
    <div class="picture" bind:this={detailPicture}>
      <Picture
        src={instrument.photo.id}
        width="450"
        height="450"
        alt={instrument.name}
      />
    </div>
  </section>
</div>

<style>
  :global(body) {
    --color-1: #fff;
    --color-2: #fff;
    --color-3: #fff;

    background: repeating-conic-gradient(var(--color-1), var(--color-2), 30deg);
    background-size: 100% 100%;
    background-position: 100% 100%;
  }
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
    margin-bottom: var(--space-xl);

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
    .picture {
      grid-row: 1;
      height: 350px;
      overflow: hidden;
      corner-shape: scoop;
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

  .slide-box {
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding-block: 0.25em;

    input {
      cursor: inherit;
      appearance: none;
      margin: 0;
      width: 3em;
      aspect-ratio: 2/1;
      background-color: var(--neutral-soft-grey);
      border-radius: 2.5rem;
      border: 1px solid var(--neutral-dark-grey);
      transition: 0.3s;

      &::after {
        content: "";
        height: 100%;
        display: block;
        aspect-ratio: 1;
        border-radius: inherit;
        transition: 0.3s;
        background-color: var(--primary-neutral);
        border: 1px solid var(--primary-dark);
      }

      &:checked {
        background-color: var(--primary-lightest);
      }

      &:checked::after {
        translate: 100%;
        background-color: var(--primary-light);
      }
    }
  }
</style>
