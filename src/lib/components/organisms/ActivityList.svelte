<script>
    import Innemen from "$lib/assets/icons/innemen.svg";
    import Uitlenen from "$lib/assets/icons/uitlenen.svg";
    import Schade from "$lib/assets/icons/schade.svg";
    import Onbekend from "$lib/assets/icons/onbekend.svg";

    const icons = {
        innemen: Innemen,
        uitlenen: Uitlenen,
        schade: Schade,
        onbekend: Onbekend,
    };

    let { log } = $props();

    const pageSize = 10;

    let page = $state(1);
    let totalPages = $derived(Math.ceil(log.length / pageSize));
    let currentPage = $derived(
        totalPages === 0 ? 0 : Math.min(page, totalPages)
    );
    let visibleLog = $derived(
        log.slice(
            Math.max(0, currentPage - 1) * pageSize,
            Math.max(0, currentPage) * pageSize
        )
    );
</script>

<section>
    <h2>Activiteiten</h2>

    {#if log.length === 0}
        <p>Geen activiteiten.</p>
    {:else}
        {#each visibleLog as event}
            <details>
                <summary>
                    <h3>
                        <img
                            src={icons[event.type_action?.toLowerCase()] ??
                                Onbekend}
                            alt=""
                            width="30"
                        />
                        {event.type_action ?? "onbekend"}
                    </h3>
                    <p>
                        {new Date(event.date_created).toLocaleTimeString("nl-NL", {
                            hour: "2-digit",
                            minute: "2-digit",
                        })}
                        {new Date(event.date_created).toLocaleDateString("nl-NL", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                        })}
                    </p>
                </summary>
                <div class="details-content">
                    <dl>
                        <div>
                            <dt>Docent:</dt>
                            <dd>{event.performed_by ?? "Prelude"}</dd>
                        </div>
                        <div>
                            <dt>Student:</dt>
                            <dd>{event.involved_party ?? "Onbekend"}</dd>
                        </div>
                        <dt>details:</dt>
                        <dd>{event.note ?? "Geen details"}</dd>
                    </dl>
                </div>
            </details>
        {/each}

        <nav>
            <button
                type="button"
                onclick={() => (page = currentPage - 1)}
                disabled={currentPage <= 1}
            >
                Vorige
            </button>

            <span>Pagina {currentPage} van {totalPages}</span>

            <button
                type="button"
                onclick={() => (page = currentPage + 1)}
                disabled={currentPage >= totalPages}
            >
                Volgende
            </button>
        </nav>
    {/if}
</section>

<style>
    section {
        margin: 0 var(--space-xs);
        display: flex;
        flex-direction: column;
        @supports (interpolate-size: allow-keywords) {
            interpolate-size: allow-keywords;
        }

        @container (min-width: 660px) {
            max-width: clamp(550px, 95%, 1200px);
            margin-inline: auto;
        }

        h2 {
            padding: var(--space-md) 0;
        }

        details {
            background-color: var(--primary-lightest);
            border-radius: var(--space-xs);
            border-bottom: solid var(--space-3xs) var(--primary-neutral);
            margin: var(--space-2xs) 0;
            padding: var(--space-2xs) var(--space-xs);
            @media (prefers-reduced-motion: no-preference) {
                transition: ease-in-out 0.25s;
            }

            &:hover {
                background-color: var(--primary-lighter);
            }

            &::details-content {
                @supports not (interpolate-size: allow-keywords) {
                    display: grid;
                    grid-template-rows: 0fr;
                    @media (prefers-reduced-motion: no-preference) {
                        transition:
                            grid-template-rows 0.3s ease-in-out,
                            content-visibility 0.3s allow-discrete;
                    }
                }

                @supports (interpolate-size: allow-keywords) {
                    height: 0;
                    overflow: clip;

                    @media (prefers-reduced-motion: no-preference) {
                        transition:
                            height 0.3s ease-in-out,
                            content-visibility 0.3s allow-discrete;
                    }
                }
            }

            summary {
                user-select: none;
                cursor: pointer;
                display: flex;
                justify-content: space-between;
                font-family: monospace;
                align-items: center;
                transition: ease-in-out 0.25s;
                outline: var(--primary-neutral);
                border-radius: var(--space-xs);
                &:focus {
                    outline: var(--space-2xs) solid var(--primary-lighter);
                }

                h3 {
                    display: flex;
                    gap: var(--space-3xs);
                    padding: var(--space-2xs) 0;
                    img {
                        width: 25px;
                        height: 25px;
                        margin: auto;
                    }
                }

                p::after {
                    content: "↑";
                    display: inline-block;
                    margin: 0 var(--space-3xs);
                    transition: ease-out 0.25s;
                }
            }

            dl {
                div {
                    display: flex;
                    gap: var(--space-2xs);
                }
                dt {
                    font-weight: bold;
                }
            }

            &:open {
                &:hover {
                    background-color: var(--primary-lightest);
                }
                &::details-content {
                    @supports not (interpolate-size: allow-keywords) {
                        grid-template-rows: 1fr;
                    }
                    @supports (interpolate-size: allow-keywords) {
                        height: auto;
                    }
                }
                summary {
                    border-bottom: solid var(--space-3xs) var(--primary-neutral);
                    border-radius: var(--space-xs) var(--space-xs) 0 0;

                    &:focus {
                        outline: var(--space-2xs) solid var(--primary-lighter);
                    }
                    p::after {
                        transform: rotate(180deg);
                    }
                }
            }
        }
    }

    @supports not (interpolate-size: allow-keywords) {
        .details-content {
            min-height: 0;
            overflow: hidden;
        }
    }
</style>