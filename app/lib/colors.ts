// Mirrors the design tokens in app/globals.css (--background, --primary,
// --secondary). Kept as plain hex here because Canvas/Three.js color props
// take literal values, not CSS custom properties.
export const COLOR_BACKGROUND = "#0a0b10";
export const COLOR_PRIMARY = "#3173c8";
export const COLOR_SECONDARY = "#e91e63";

// Alternates the two accent colors across scenes, so adjacent 3D Scenes
// read as visually distinct without each one picking its own color.
export function sceneAccentColor(sceneIndex: number): string {
    return sceneIndex % 2 === 0 ? COLOR_PRIMARY : COLOR_SECONDARY;
}
