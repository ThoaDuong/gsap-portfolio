"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { ScrollControls, Scroll } from "@react-three/drei";
import { EffectComposer, Bloom, DepthOfField } from "@react-three/postprocessing";
import CameraRig from "../three/CameraRig";
import PlaceholderScene from "../three/PlaceholderScene";
import { HeroContent } from "../three/scenes/HeroScene";
import { SCENE_COUNT } from "../three/sceneLayout";
import { COLOR_BACKGROUND } from "../lib/colors";
import LoadingScreen from "./LoadingScreen";

export default function ThreeDExperience() {
    return (
        <div className="fixed inset-0">
            <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
                <color attach="background" args={[COLOR_BACKGROUND]} />

                <Suspense fallback={null}>
                    <ScrollControls pages={SCENE_COUNT} damping={0.25}>
                        <CameraRig />
                        <PlaceholderScene />
                        <Scroll html>
                            <HeroContent />
                        </Scroll>
                    </ScrollControls>
                </Suspense>

                <EffectComposer>
                    <Bloom intensity={0.6} luminanceThreshold={0.2} luminanceSmoothing={0.9} />
                    <DepthOfField focusDistance={0.01} focalLength={0.05} bokehScale={3} />
                </EffectComposer>
            </Canvas>

            <LoadingScreen />
        </div>
    );
}
