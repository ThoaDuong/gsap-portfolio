// The durable scene-position math: how many scenes exist along the scroll
// path and where each one sits in z. CameraRig and every Scene (placeholder
// today, real per-section Scenes from #4/#5 onward) read from here, so
// swapping scene content never requires touching the camera's math.
export const SCENE_COUNT = 5;
const SCENE_SPACING = 10;

export function sceneDepth(index: number) {
    return -index * SCENE_SPACING;
}

export function totalScrollDepth() {
    return sceneDepth(SCENE_COUNT - 1);
}
