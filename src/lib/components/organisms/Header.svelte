<script>
    import logo from '$lib/assets/favicon.svg';
    import { onMount, tick } from 'svelte';
    import { gsap } from 'gsap';

    const navLinks = [
        {
            href: '/home',
            label: 'Home',
            characters: Array.from('Home')
        },
        {
            href: '/',
            label: 'Instrumenten',
            characters: Array.from('Instrumenten')
        }
    ];

    const centerCharacters = Array.from('cool kunst en cultuur');

    let navElement;
    let expanded = $state(false);
    let bubbled = $state(false);
    const tweens = [];

    onMount(() => {
        return () => {
            tweens.forEach((tween) => tween.kill());
        };
    });

    function expandHeader() {
        if (expanded) return;

        const rect = navElement.getBoundingClientRect();

        gsap.set(navElement, {
            height: rect.height,
            minHeight: rect.height,
            maxHeight: rect.height
        });

        expanded = true;

        tweens.push(
            gsap.to(navElement, {
                height: window.innerHeight,
                minHeight: window.innerHeight,
                maxHeight: window.innerHeight,
                duration: 0.9,
                ease: 'power3.inOut',
                onComplete: animateLetters
            })
        );
    }

    async function animateLetters() {
        bubbled = true;
        await tick();

        const letters = navElement.querySelectorAll('.float-letter');
        const bubbles = navElement.querySelectorAll('.bubble-bg');

        if (!letters.length || !bubbles.length) return;

        const bubbleSize = getComputedStyle(bubbles[0]).width;

        tweens.push(
            gsap.fromTo(
                bubbles,
                { width: 0, height: 0, opacity: 0 },
                {
                    width: bubbleSize,
                    height: bubbleSize,
                    opacity: 1,
                    duration: 0.35,
                    stagger: 0.035,
                    ease: 'back.out(1.8)',
                    onComplete: () => {
                        tweens.push(
                            gsap.to(letters, {
                                y: () =>
                                    gsap.utils.random(
                                        -window.innerHeight * 1.2,
                                        -window.innerHeight * 0.8
                                    ),
                                x: () => gsap.utils.random(-100, 100),
                                rotation: () => gsap.utils.random(-40, 40),
                                opacity: 0,
                                duration: () => gsap.utils.random(4, 7),
                                stagger: { each: 0.12, from: 'random' },
                                ease: 'none'
                            })
                        );
                    }
                }
            )
        );
    }

    function minimiseHeader() {
        tweens.forEach((tween) => tween.kill());
        tweens.length = 0;

        gsap.killTweensOf(navElement);

        const animatedElements = navElement.querySelectorAll(
            '.float-letter, .bubble-bg'
        );

        gsap.killTweensOf(animatedElements);
        gsap.set(animatedElements, { clearProps: 'all' });
        gsap.set(navElement, { clearProps: 'all' });

        bubbled = false;
        expanded = false;
    }
</script>

<nav bind:this={navElement} class:expanded>
    <div class="nav-inner">
        <a class="logo-link" href="/">
            <img src={logo} alt="Logo cool" />
        </a>

        {#each navLinks as link (link.href)}
            <a class="nav-link" href={link.href}>
                <span class="letter-run">
                    {#each link.characters as character, index (index)}
                        {#if character === ' '}
                            <span class="letter-space">&nbsp;</span>
                        {:else}
                            <span class="float-letter" class:is-bubble={bubbled}>
                                <span class="bubble-bg"></span>
                                <span class="glyph">{character}</span>
                            </span>
                        {/if}
                    {/each}
                </span>
            </a>
        {/each}
    </div>

    {#if !expanded}
        <button
            class="header-control"
            type="button"
            onclick={expandHeader}
        >
            Expand
        </button>
    {:else}
        <button
            class="header-control"
            type="button"
            onclick={minimiseHeader}
        >
            Minimise
        </button>

        <h1 class="center-title">
            <span class="letter-run">
                {#each centerCharacters as character, index (index)}
                    {#if character === ' '}
                        <span class="letter-space">&nbsp;</span>
                    {:else}
                        <span class="float-letter" class:is-bubble={bubbled}>
                            <span class="bubble-bg"></span>
                            <span class="glyph">{character}</span>
                        </span>
                    {/if}
                {/each}
            </span>
        </h1>
    {/if}
</nav>

<style>
    nav {
        position: relative;
        z-index: 1;
        width: 100vw;
        max-height: 20vh;
        margin-bottom: var(--space-md);
        overflow: hidden;
        background-color: var(--primary-lightest);
        filter: drop-shadow(0 3px 1px var(--neutral-light-grey));
    }

    .nav-inner {
        width: 100%;
        min-height: var(--space-3xl);
        margin-inline: auto;
        padding: var(--space-xs);
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: var(--space-md);
        font-family: var(--font-primary);
        font-size: var(--font-size-body-md);
        font-weight: var(--font-weight-bold);
    }

    .nav-inner a {
        color: var(--primary-darkest);
        text-decoration: none;
    }

    .nav-inner a:hover,
    .nav-inner a:focus-visible {
        text-decoration: underline;
    }

    .logo-link img {
        max-height: var(--space-3xl);
        padding: var(--space-xs) var(--space-2xl) var(--space-xs) var(--space-xs);
    }

    .header-control {
        position: absolute;
        top: var(--space-xs);
        right: var(--space-xs);
        z-index: 4;
        padding: 0.5rem 0.8rem;
        border: 1px solid var(--primary-darkest);
        border-radius: 0.35rem;
        color: var(--primary-darkest);
        background: var(--primary-lightest);
        font: inherit;
        cursor: pointer;
    }

    .expanded {
        margin: 0;
    }

    .expanded .logo-link {
        display: none;
    }

    .expanded .nav-inner {
        position: absolute;
        inset: 0;
        width: 100%;
        max-width: none;
        height: 100%;
        min-height: 100%;
        margin: 0;
        padding: 4rem 2rem 2rem;
        display: flex;
        flex-direction: row;
        align-items: flex-start;
        justify-content: center;
        gap: 2rem;
    }

    .expanded .nav-link {
        font-size: clamp(1.5rem, 4vw, 3rem);
    }

    .letter-run {
        display: inline-flex;
        align-items: center;
        justify-content: center;
    }

    .float-letter {
        position: relative;
        display: inline-block;
    }

    .bubble-bg {
        position: absolute;
        top: 50%;
        left: 50%;
        z-index: 0;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: white;
        opacity: 0;
        transform: translate(-50%, -50%);
        pointer-events: none;
    }

    .is-bubble .bubble-bg {
        width: clamp(2.75rem, 6vw, 4rem);
        height: clamp(2.75rem, 6vw, 4rem);
        opacity: 1;
    }

    .glyph {
        position: relative;
        z-index: 1;
    }

    .is-bubble .glyph {
        color: #25284d;
    }

    .letter-space {
        width: 0.4em;
    }

    .center-title {
        position: absolute;
        top: 50%;
        left: 50%;
        z-index: 2;
        width: min(90vw, 1000px);
        margin: 0;
        display: flex;
        justify-content: center;
        transform: translate(-50%, -50%);
        font-family: var(--font-primary);
        font-size: clamp(2rem, 7vw, 6rem);
        text-align: center;
        pointer-events: none;
    }

    @media (min-width: 660px) {
        .nav-inner {
            max-width: clamp(550px, 95%, 1200px);
        }
    }
</style>