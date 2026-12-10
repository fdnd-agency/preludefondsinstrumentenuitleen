<script>
    import jaeger from "$lib/assets/sound/jaeger.mp3";
    import gsap from "gsap";
    import { onMount } from "svelte";

    /**
     * @type {gsap.TweenTarget}
     */
    let button;
    /**
     * @type {HTMLAudioElement}
     */
    let audio;
    /**
     * @type {gsap.core.Timeline}
     */
    let tl;
    let isAnimating = $state(false);
    let idleAnimation;

    onMount(() => {
        audio = new Audio(jaeger);
        audio.preload = "auto";

        idleAnimation = gsap.to(button, {});

        gsap.utils.toArray(".drop").forEach((drop, i) => {
            const fallDistance = 180;

            gsap.set(drop, {
                y: 0,
                scaleY: 0.6,
                opacity: 0,
            });

            gsap.timeline({
                repeat: -1,
                delay: i * 0.7,
                repeatDelay: gsap.utils.random(0.3, 1.2),
            })
                .to(drop, {
                    opacity: 1,
                    scaleY: 1,
                    duration: 1,
                })
                .to(drop, {
                    scaleX: 1,
                    scaleY: 1.2,
                    duration: 0.2,
                })
                .to(drop, {
                    y: fallDistance,
                    borderRadius: "75%",
                    scaleX: 0.9,
                    scaleY: 1.3,
                    duration: gsap.utils.random(0.7, 1.3),
                    ease: "power2.in",
                })

                .to(drop, {
                    opacity: 0,
                    duration: 0.25,
                });
        });

        return () => {
            tl?.kill();
            audio?.pause();
        };
    });

    function startAnimations() {
        if (isAnimating) return;
        isAnimating = true;

        audio.currentTime = 0;
        audio.play().catch((err) => console.warn("Audio blocked:", err));

        tl = gsap.timeline({
            onComplete: () => {
                isAnimating = false;
            },
        });
    }
</script>

<button type="submit" bind:this={button} onclick={startAnimations} disabled={isAnimating}>
    submit
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
    <span class="drop"></span>
</button>

<style>
    button {
        text-decoration: none;
        display: flex;
        place-content: center;
        padding: 1rem 2em;
        border-radius: 0.75rem;
        font-size: 1rem;
        text-align: center;
        height: min-content;
        width: clamp(125px, 100%, 250px);
        margin: 0 auto;
        color: white;
        transition: ease-in-out 0.3s;

        position: relative;
        overflow: visible;

        background: linear-gradient(
            90deg,
            #4a0000,
            #a00000 35%,
            #700000 70%,
            #350000
        );

        box-shadow:
            0 2px 4px rgba(0, 0, 0, 0.5),
            inset 0 2px 3px rgba(255, 60, 60, 0.25);

        &:hover {
            background-color: #ff0000;
            cursor: pointer;
        }
    }

    .drop {
        position: absolute;
        top: 100%;
        width: random(5px, 10px);
        height: random(12px, 25px);
        left: random(0%, 100%);
        border-radius: 0 0 50% 50%;
        transform-origin: top;
        background: linear-gradient(135deg, #c00000, #800000 45%, #400000);

        box-shadow:
            inset 2px 1px 3px rgba(255, 80, 80, 0.35),
            1px 2px 5px rgba(0, 0, 0, 0.4);
    }
</style>
