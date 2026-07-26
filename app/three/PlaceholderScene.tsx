"use client";

import { COLOR_PRIMARY, COLOR_SECONDARY } from "../lib/colors";
import { SCENE_COUNT, sceneDepth } from "./sceneLayout";

// Temporary scene content proving the 3D pipeline end-to-end (Canvas,
// scroll-driven camera, post-processing) before real per-section Scenes
// (procedural geometry synced to DOM content) land in #4/#5.
const SCENE_COLORS = [COLOR_PRIMARY, COLOR_SECONDARY];

export default function PlaceholderScene() {
    return (
        <>
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={2} />

            {Array.from({ length: SCENE_COUNT }, (_, index) => (
                <mesh key={index} position={[0, 0, sceneDepth(index)]}>
                    <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
                    <meshStandardMaterial
                        color={SCENE_COLORS[index % SCENE_COLORS.length]}
                        emissive={SCENE_COLORS[index % SCENE_COLORS.length]}
                        emissiveIntensity={0.4}
                        roughness={0.3}
                        metalness={0.6}
                    />
                </mesh>
            ))}
        </>
    );
}
