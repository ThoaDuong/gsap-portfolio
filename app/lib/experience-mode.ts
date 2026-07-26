export type ExperienceMode = "3d" | "2d";

// Tailwind's `lg` breakpoint, chosen over `md` because the scroll-driven
// 3D Experience shouldn't run on tablet-sized hardware (see ADR-0001).
const DESKTOP_MIN_WIDTH = 1024;

export function resolveExperienceMode(
    viewportWidth: number,
    prefersReducedMotion: boolean
): ExperienceMode {
    if (prefersReducedMotion) return "2d";
    if (viewportWidth < DESKTOP_MIN_WIDTH) return "2d";
    return "3d";
}
