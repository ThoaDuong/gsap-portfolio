"use client";

import { COLOR_SECONDARY } from "../lib/colors";
import { SCENE_COUNT, sceneDepth } from "./sceneLayout";
import { HeroGeometry } from "./scenes/HeroScene";

// Scene 0 (Hero) has real content — see scenes/HeroScene.tsx. Scenes 1-4
// remain generic placeholder geometry until a later ticket replaces them.
const PLACEHOLDER_COLOR = COLOR_SECONDARY;

export default function PlaceholderScene() {
    return (
        <>
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={2} />

            <HeroGeometry />

            {Array.from({ length: SCENE_COUNT - 1 }, (_, i) => {
                const index = i + 1;
                return (
                    <mesh key={index} position={[0, 0, sceneDepth(index)]}>
                        <torusKnotGeometry args={[1.5, 0.4, 128, 32]} />
                        <meshStandardMaterial
                            color={PLACEHOLDER_COLOR}
                            emissive={PLACEHOLDER_COLOR}
                            emissiveIntensity={0.4}
                            roughness={0.3}
                            metalness={0.6}
                        />
                    </mesh>
                );
            })}
        </>
    );
}
