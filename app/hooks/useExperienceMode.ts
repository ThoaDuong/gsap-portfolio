"use client";

import { useEffect, useState } from "react";
import { resolveExperienceMode, type ExperienceMode } from "../lib/experience-mode";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function useExperienceMode(): ExperienceMode {
    const [mode, setMode] = useState<ExperienceMode>("2d");

    useEffect(() => {
        const reducedMotionQuery = window.matchMedia(REDUCED_MOTION_QUERY);

        const updateMode = () => {
            setMode(resolveExperienceMode(window.innerWidth, reducedMotionQuery.matches));
        };

        updateMode();

        window.addEventListener("resize", updateMode);
        reducedMotionQuery.addEventListener("change", updateMode);

        return () => {
            window.removeEventListener("resize", updateMode);
            reducedMotionQuery.removeEventListener("change", updateMode);
        };
    }, []);

    return mode;
}
