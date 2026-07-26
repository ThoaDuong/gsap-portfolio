# Dual-experience architecture: 3D Experience on desktop, 2D Fallback everywhere else

The portfolio rebuild commits to an immersive, scroll-driven 3D scene running continuously across the whole site. Running that scene universally would risk poor performance and battery drain on mobile GPUs, and can trigger discomfort for users with motion sensitivity. We decided the 3D Experience renders only on desktop viewports; mobile viewports and any client with `prefers-reduced-motion` set instead render the 2D Fallback — a separate layout, independently redesigned to match the same visual identity, using framer-motion for its animation.

## Considered Options

- **Universal 3D, optimized for all devices** — rejected: performance and motion-sickness risk too high to guarantee on arbitrary mobile hardware.
- **Desktop 3D + reuse of the pre-rebuild mobile design as-is** — rejected: would leave most traffic (mobile is typically the majority of portfolio visits) seeing the old design, defeating the point of the rebuild.

## Consequences

Two presentation layers must be designed and maintained in parallel, forked by device type and motion preference. Section content stays shared; only the rendering/animation layer diverges.
