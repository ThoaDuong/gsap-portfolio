# Portfolio Site

Thoa Duong's personal single-page portfolio. As of the 3D rebuild, the site is presented as two parallel experiences that share the same content and visual identity but diverge in presentation medium.

## Language

**3D Experience**:
The desktop-only presentation of the portfolio: a continuous, procedurally-generated 3D scene where the camera moves along a path as the user scrolls, arriving at each section in sequence.
_Avoid_: 3D mode, WebGL view

**2D Fallback**:
The alternate presentation shown whenever the 3D Experience isn't appropriate — on mobile viewports, or when the OS reports `prefers-reduced-motion`. Standard scroll-reveal animation (framer-motion) over a 2D layout, redesigned to match the 3D Experience's visual identity rather than reusing the pre-rebuild design.
_Avoid_: mobile version, reduced-motion mode — both are *triggers* for the same fallback, not distinct fallbacks with different designs.

**Scene**:
One "act" within the 3D Experience — the 3D staging of a single section (Hero, Skills, etc.) that the camera arrives at as the user scrolls to that point.
_Avoid_: stage, chapter
