"use client";

import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { totalScrollDepth } from "./sceneLayout";

// Camera trails every scene's z position by this fixed distance, so it
// starts 10 units in front of scene 0 (z=0) and ends 10 units in front
// of the last scene (z=totalScrollDepth()) at the end of scroll.
const CAMERA_LEAD = 10;

export default function CameraRig() {
    const scroll = useScroll();

    useFrame((state) => {
        const lookAtZ = scroll.offset * totalScrollDepth();
        state.camera.position.z = lookAtZ + CAMERA_LEAD;
        state.camera.lookAt(0, 0, lookAtZ);
    });

    return null;
}
