"use client";

import { useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { sceneOffset, SCENE_FADE_WINDOW } from "./sceneLayout";

// Fades a DOM element in as the scroll-driven camera arrives at scene
// `sceneIndex`'s exact offset (per sceneLayout.sceneOffset) and back out as
// it departs toward a neighboring scene, via drei's scroll.curve — a
// 0->1->0 bell curve. (scroll.range is NOT equivalent: it only ramps up
// and then stays at 1, so content would never fade back out.) Mutates
// style.opacity directly inside useFrame rather than React state, since
// this runs every frame. Reused by every Scene's content component — Hero
// here, Skills/TechnicalSkills/Experience/Contact in a later ticket.
export function useScrollFade<T extends HTMLElement>(sceneIndex: number): RefObject<T | null> {
    const ref = useRef<T>(null);
    const scroll = useScroll();
    const center = sceneOffset(sceneIndex);

    useFrame(() => {
        if (!ref.current) return;
        const focus = scroll.curve(center - SCENE_FADE_WINDOW, SCENE_FADE_WINDOW * 2);
        ref.current.style.opacity = String(focus);
    });

    return ref;
}
