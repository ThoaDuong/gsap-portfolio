# 3D tech stack: React Three Fiber + drei, procedural content only, GSAP removed

The 3D Experience (see [ADR-0001](./0001-dual-experience-architecture.md)) needs a rendering approach that integrates with the existing React/Next.js codebase and drives a camera through scroll. We chose React Three Fiber + drei: drei's `ScrollControls` maps scroll position directly to camera position without an extra scroll library, and `useProgress` drives the loading screen. All 3D content is procedural — code-generated geometry and shaders — with no imported 3D models, since asset creation (e.g. Blender) is outside coding scope. Post-processing is limited to bloom + depth of field via `@react-three/postprocessing`. GSAP, previously used only for the particle background's fade-in, is removed entirely; framer-motion becomes the sole animation library across both the 3D Experience's surrounding UI and the 2D Fallback.

## Considered Options

- **Vanilla Three.js** — rejected: no React integration, would require manual canvas/lifecycle management against the grain of the rest of the codebase.
- **Lenis or GSAP ScrollSmoother for scroll-to-camera mapping** — rejected: extra dependency (Lenis) or licensing cost (ScrollSmoother is a paid GSAP plugin) when drei's `ScrollControls` already covers the need.
- **Custom-modeled 3D assets** — rejected: requires an external 3D design pipeline, not achievable through code alone.
- **Keeping GSAP alongside framer-motion** — rejected: two animation libraries doing overlapping work with no clear division of responsibility.

## Consequences

No external 3D asset pipeline is needed — all visual effects must be achievable through code-driven geometry and shaders. Introducing a modeled asset later would be a deviation from this decision, not an extension of it.

"Framer-motion is the sole animation library" has one narrow, deliberate exception: fading a Scene's DOM content in and out as the scroll-driven camera arrives at and departs from it (see `useScrollFade`) mutates `style.opacity` directly inside R3F's `useFrame`, not through framer-motion. This isn't a second general-purpose animation system — framer-motion's `useInView` observes real DOM intersection via `IntersectionObserver`, which cannot see drei's virtual scroll offset inside the 3D Experience's `ScrollControls`, so there's no framer-motion-native way to drive this specific fade. Every future Scene's content component should reuse `useScrollFade` rather than reaching for framer-motion or inventing a third mechanism.
