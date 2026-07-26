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

// The scroll offset (0-1) at which CameraRig's camera exactly arrives at
// scene `index`: since CameraRig sets lookAtZ = offset * totalScrollDepth(),
// and scene `index` sits at sceneDepth(index) = index/(SCENE_COUNT-1) of the
// way through totalScrollDepth(), arrival happens at that same fraction —
// NOT index/SCENE_COUNT, which would misalign with the camera by one scene's
// width. Any scene-content fade must center on this, not a naive N-slice.
export function sceneOffset(index: number) {
    return index / (SCENE_COUNT - 1);
}

// Half-width of the window between two adjacent scenes' arrival offsets —
// the natural fade span for a scene to go from invisible (at a neighbor's
// arrival point) to fully visible (at its own) and back.
export const SCENE_FADE_WINDOW = 1 / (SCENE_COUNT - 1);
