"use client";

import { useRef } from "react";
import type { Mesh } from "three";
import { useFrame } from "@react-three/fiber";
import { sceneDepth } from "../sceneLayout";
import { useScrollFade } from "../useScrollFade";
import { COLOR_PRIMARY } from "../../lib/colors";

const HERO_SCENE_INDEX = 0;

export function HeroGeometry() {
    const meshRef = useRef<Mesh>(null);

    useFrame((_, delta) => {
        if (meshRef.current) meshRef.current.rotation.y += delta * 0.2;
    });

    return (
        <mesh ref={meshRef} position={[0, 0, sceneDepth(HERO_SCENE_INDEX)]}>
            <icosahedronGeometry args={[1.8, 1]} />
            <meshStandardMaterial
                color={COLOR_PRIMARY}
                emissive={COLOR_PRIMARY}
                emissiveIntensity={0.5}
                roughness={0.2}
                metalness={0.7}
            />
        </mesh>
    );
}

export function HeroContent() {
    const fadeRef = useScrollFade<HTMLDivElement>(HERO_SCENE_INDEX);

    return (
        <div
            ref={fadeRef}
            className="absolute inset-x-0 flex h-screen flex-col items-center justify-center px-4 text-center"
            style={{ top: `${HERO_SCENE_INDEX * 100}vh` }}
        >
            <h1
                className="text-5xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white"
                style={{ letterSpacing: "-0.02em" }}
            >
                THOA DUONG
            </h1>
            <p className="mt-6 text-sm sm:text-base md:text-lg font-semibold tracking-[0.3em] text-white uppercase">
                Full-stack Developer
            </p>
        </div>
    );
}
