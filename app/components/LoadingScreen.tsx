"use client";

import { useProgress } from "@react-three/drei";
import { COLOR_BACKGROUND, COLOR_PRIMARY } from "../lib/colors";

export default function LoadingScreen() {
    const { active, progress } = useProgress();

    if (!active) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4"
            style={{ backgroundColor: COLOR_BACKGROUND }}
        >
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
                <div
                    className="h-full transition-[width] duration-200 ease-out"
                    style={{ width: `${progress}%`, backgroundColor: COLOR_PRIMARY }}
                />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-500">
                Loading {Math.round(progress)}%
            </p>
        </div>
    );
}
