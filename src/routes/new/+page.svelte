<script>
    import InstrumentNew from "$lib/components/organisms/InstrumentNew.svelte";

    let { data, form } = $props();
</script>

<section>
    <InstrumentNew {data} {form} />
</section>

<button
    type="button"
    aria-label="Scroll to top"
    onclick={() => window.scrollTo({ top: 0, behavior: "auto" })}
>
    <span aria-hidden="true">⚙</span>
    <span aria-hidden="true">⚙</span>
    <span aria-hidden="true">↑</span>
</button>

<style>
    section {
        display: grid;
        margin: 0 var(--space-xs);
        gap: var(--space-2xs) 0;
    }

    :global(html) {
        scroll-behavior: smooth;
    }

    button {
        position: fixed;
        z-index: 100;
        right: 1.5rem;
        bottom: 1.5rem;
        display: grid;
        place-items: center;
        width: 4.5rem;
        height: 4.5rem;
        padding: 0;
        color: #f0c27b;
        background: radial-gradient(circle, #55402a 0 43%, #24170d 44%);
        border: 3px solid #a87335;
        border-radius: 50%;
        box-shadow:
            0 0 0 3px #24170d,
            0 0 0 5px #7e542a,
            inset 0 0 0 2px #d0a05d,
            0 8px 22px rgb(0 0 0 / 45%);
        cursor: pointer;
    }

    button::before,
    button::after {
        position: absolute;
        top: -0.7rem;
        width: 0.45rem;
        height: 0.9rem;
        border: 2px solid #e8dcc5;
        border-bottom: 0;
        border-radius: 50% 50% 0 0;
        content: "";
        opacity: 0;
        pointer-events: none;
        animation: steam 1.8s ease-out infinite;
    }

    button::before {
        left: 30%;
    }

    button::after {
        left: 65%;
        animation-delay: 900ms;
    }

    button > span:first-child {
        position: absolute;
        top: 0.5rem;
        left: 0.55rem;
        font-size: 2rem;
        animation: spin 12s linear infinite;
    }

    button > span:nth-child(2) {
        position: absolute;
        right: 0.5rem;
        bottom: 0.55rem;
        color: #c48b49;
        font-size: 1.25rem;
        animation: spin 8s linear infinite reverse;
    }

    button > span:nth-child(3) {
        position: relative;
        z-index: 1;
        margin-top: -0.25rem;
        color: #fff1d5;
        font: 700 1.7rem/1 system-ui, sans-serif;
        text-shadow: 0 2px 4px #160e07;
    }

    button:hover {
        filter: brightness(1.2);
    }

    button:focus-visible {
        outline: 3px solid #fff1d5;
        outline-offset: 7px;
    }

    @keyframes spin {
        to {
            rotate: 1turn;
        }
    }

    @keyframes crank {
        from {
            rotate: -35deg;
        }
        to {
            rotate: 685deg;
        }
    }

    @keyframes steam {
        0% {
            opacity: 0;
            transform: translateY(5px) scale(0.6);
        }
        25% {
            opacity: 0.8;
        }
        100% {
            opacity: 0;
            transform: translateY(-23px) scale(1.2);
        }
    }

    @supports (animation-timeline: scroll(root block)) {
        button > span:first-child,
        button > span:nth-child(2) {
            animation: crank 1s linear both;
            animation-timeline: scroll(root block);
            animation-range: 0px 900px;
        }

        button > span:nth-child(2) {
            animation-direction: reverse;
        }
    }

    @supports (translate: random(element-scoped, -10px, 10px)) {
        button::before,
        button::after {
            translate: random(element-scoped, -10px, 10px) 0;
            animation-delay: random(element-scoped, -1s, 0s);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        :global(html) {
            scroll-behavior: auto;
        }

        button::before,
        button::after,
        button > span:first-child,
        button > span:nth-child(2) {
            animation: none;
        }
    }
</style>