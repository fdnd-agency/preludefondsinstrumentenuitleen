<script>
    import close from "$lib/assets/icons/close.svg";
    import successIcon from "$lib/assets/icons/check-circle.svg";
    import errorIcon from "$lib/assets/icons/do_not_disturb_on.svg";
    import infoIcon from "$lib/assets/icons/alert-triangle.svg";
    let { message } = $props();
    let visible = $state(true);
    let icons = {
        success: { icon: successIcon },
        error: { icon: errorIcon },
        info: { icon: infoIcon },
    };
    $effect(() => {
        if (!message) return;

        visible = true;

        const timeout = setTimeout(() => {
            visible = false;
        }, 5000);

        return () => clearTimeout(timeout);
    });

    function dismiss() {
        visible = false;
    }
</script>

{#if visible && message}
    <div class="{message.type ?? ''} flash-message">
        <img src={icons[message.type].icon} alt="" width="20"/>
        <h2>{message.type}</h2>
        <p>{message.message}</p>
        <button aria-label="bericht sluiten" onclick={dismiss}>
            <img src={close} width="20" alt="" />
        </button>
        <div class="progress">
            <div class="progress-bar"></div>
        </div>
    </div>
{/if}

<style>
    .flash-message {
        display: grid;
        grid-template-columns: 20px min-content 1fr min-content 20px;
        container-type: inline-size;
        position: fixed;
        padding: var(--space-md) 0 0 0;
        background-color: var(--primary-lightest);
        border-radius: var(--space-xs);
        width: clamp(340px, 90%, 600px);
        align-content: center;
        justify-content: left;
        margin: 0 auto;
        left: 0;
        right: 0;
        img {
            align-self: center;
            grid-column: 2;
        }
        h2 {
            grid-column: 3;
            grid-row: 1;
            color: var(--color-text);
            font-weight: var(--font-weight-regular);
        }
        p {
            grid-column: 2/-2;
        
        }
        button {
            grid-row: 1;
            grid-column: 3;
            background-color: transparent;
            border: none;
            margin-left: auto;
            border-radius: var(--space-md);
            transition: ease-in-out 0.3s;
            img {
                transition: inherit;
            }
            &:hover {
                cursor: pointer;
            }
            &:focus {
                outline: var(--space-3xs) solid var(--primary-neutral);
                img {
                    scale: 1.1;
                }
            }
        }
    }

    .progress {
        grid-column: 1/-1;
        width: 100%;
        height: 5px;
        overflow: hidden;
        border-radius: 0 0 var(--space-xs) var(--space-xs);
        @media (prefers-reduced-motion: no-preference) {
            .progress-bar {
                height: 100%;
                width: 100%;
                background-color: var(--progress-color);
                animation: countdown 5s forwards linear;
            }
        }
    }

    @keyframes countdown {
        from {
            width: 100%;
        }
        to {
            width: 0%;
        }
    }

    .success {
        --progress-color: var(--positive-neutral);
        border: solid var(--space-3xs) var(--positive-neutral);
        background-color: var(--positive-lightest);
    }

    .error {
        --progress-color: var(--caution-neutral);
        border: solid var(--space-3xs) var(--caution-neutral);
        background-color: var(--caution-lightest);
    }
</style>
