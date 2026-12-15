<script>
    let { message } = $props();
    let visible = $state(true);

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
    <div>
        <h2>{message.type}</h2>
        <p>{message.message}</p>
        <button class="button primary" onclick={dismiss}> Sluiten</button>
    </div>
{/if}

<style>
    div {
        position: fixed;
        background-color: var(--primary-lightest);
        padding: var(--space-md);
    }
</style>
