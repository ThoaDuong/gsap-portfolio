import { COLOR_BACKGROUND } from "../lib/colors";

// Shown while the 3D Experience's code chunk itself is downloading — a gap
// LoadingScreen (inside that chunk) can't cover since it hasn't loaded yet.
// Deliberately free of any three.js/@react-three imports so this fallback
// doesn't pull the heavy bundle back into ExperienceRoot's static import graph.
export default function ThreeDExperienceFallback() {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center"
            style={{ backgroundColor: COLOR_BACKGROUND }}
        >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
                Loading
            </p>
        </div>
    );
}
