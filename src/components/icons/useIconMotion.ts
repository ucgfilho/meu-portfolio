import { useEffect } from "react";

const activeAttribute = "data-icon-motion-active";
const controls = "a[href], button";

interface IconTrack {
    animation: Animation;
    duration: number;
    holdAt: number;
    elapsed: number;
}

interface IconInteraction {
    tracks: IconTrack[];
    hovered: boolean;
    focused: boolean;
}

export function useIconMotion() {
    useEffect(() => {
        if (typeof CSSAnimation === "undefined") return;

        const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
        const interactions = new Map<Element, IconInteraction>();
        let animationFrame: number | undefined;
        let lastFrame: number | undefined;

        const clear = (control: Element) => {
            control.removeAttribute(activeAttribute);
            interactions.delete(control);
        };

        const advance = (now: number) => {
            animationFrame = undefined;
            const delta = lastFrame === undefined ? 0 : now - lastFrame;
            let moving = false;

            for (const [control, interaction] of interactions) {
                const held = interaction.hovered || interaction.focused;
                let atTarget = true;

                for (const track of interaction.tracks) {
                    const target = held ? track.holdAt : track.duration;
                    const remaining = target - track.elapsed;
                    track.elapsed += Math.sign(remaining) * Math.min(delta, Math.abs(remaining));
                    track.animation.currentTime = track.elapsed;
                    atTarget &&= track.elapsed === target;
                }

                if (!control.isConnected || (!held && atTarget)) clear(control);
                else moving ||= !atTarget;
            }

            lastFrame = moving ? now : undefined;
            if (moving) animationFrame = requestAnimationFrame(advance);
        };

        const update = (control: Element, source: "hovered" | "focused", active: boolean) => {
            let interaction = interactions.get(control);
            if (active && !interaction) {
                if (!motion.matches || control.matches(":disabled, [aria-disabled='true']")
                    || !control.querySelector('[class*="icon-motion-"]')) return;

                control.setAttribute(activeAttribute, "");
                const tracks = control.getAnimations({ subtree: true }).flatMap(animation => {
                    if (!(animation instanceof CSSAnimation) || !animation.animationName.startsWith("icon-")) return [];
                    const duration = animation.effect?.getComputedTiming().activeDuration;
                    if (typeof duration !== "number" || duration <= 0 || !Number.isFinite(duration)) return [];
                    const holdAt = animation.animationName === "icon-flag" ? duration : duration / 2;
                    return [{ animation, duration, holdAt, elapsed: 0 }];
                });

                if (!tracks.length) {
                    clear(control);
                    return;
                }

                interaction = { tracks, hovered: false, focused: false };
                interactions.set(control, interaction);
            }

            if (!interaction) return;
            interaction[source] = active;
            if (animationFrame === undefined) animationFrame = requestAnimationFrame(advance);
        };

        const handlePointer = (event: PointerEvent) => {
            if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
            const control = event.target.closest(controls);
            if (!control || (event.relatedTarget instanceof Node && control.contains(event.relatedTarget))) return;
            update(control, "hovered", event.type === "pointerover");
        };

        const handleFocus = (event: FocusEvent) => {
            if (!(event.target instanceof Element) || !event.target.matches(controls)) return;
            update(event.target, "focused", event.type === "focusin" && event.target.matches(":focus-visible"));
        };

        const reset = () => {
            if (animationFrame !== undefined) cancelAnimationFrame(animationFrame);
            animationFrame = undefined;
            lastFrame = undefined;
            interactions.forEach((_, control) => clear(control));
        };

        document.addEventListener("pointerover", handlePointer);
        document.addEventListener("pointerout", handlePointer);
        document.addEventListener("focusin", handleFocus);
        document.addEventListener("focusout", handleFocus);
        motion.addEventListener("change", reset);

        return () => {
            document.removeEventListener("pointerover", handlePointer);
            document.removeEventListener("pointerout", handlePointer);
            document.removeEventListener("focusin", handleFocus);
            document.removeEventListener("focusout", handleFocus);
            motion.removeEventListener("change", reset);
            reset();
        };
    }, []);
}
