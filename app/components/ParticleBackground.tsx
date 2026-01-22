"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface SlantedLine {
    // Cluster properties
    clusterId: number;
    clusterCenterX: number;
    clusterCenterY: number;
    // Individual line properties within cluster
    angleOffset: number;
    radiusOffset: number;
    length: number;
    opacity: number;
    rotationSpeed: number;
    // Height ratio: 1 = full height, < 1 = partial height
    heightRatio: number;
    isFullHeight: boolean;
    // Dot color
    color: { r: number; g: number; b: number };
}

export default function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const linesRef = useRef<SlantedLine[]>([]);
    const animationRef = useRef<number>(0);
    const timeRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Line angle: 120 degrees (slight slant from top to bottom-right)
        const lineAngle = (120 * Math.PI) / 180;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        const initLines = () => {
            linesRef.current = [];

            // Seeded pseudo-random function for consistent results
            const seededRandom = (seed: number) => {
                const x = Math.sin(seed * 9999) * 10000;
                return x - Math.floor(x);
            };

            // Calculate diagonal length of screen for full-length lines
            const screenDiagonal = Math.sqrt(canvas.width * canvas.width + canvas.height * canvas.height);

            // Fixed grid layout for even distribution
            const cols = 4;
            const rows = 3;
            const numClusters = cols * rows;
            const cellWidth = canvas.width / cols;
            const cellHeight = canvas.height / rows;

            // Possible height ratios for non-full lines (short to medium-long)
            const heightRatios = [0.2, 0.25, 0.33, 0.5, 0.66, 0.75];

            // Vibrant colors for dots
            const colors = [
                { r: 255, g: 105, b: 180 }, // Pink
                { r: 0, g: 255, b: 127 },   // Spring Green
                { r: 0, g: 245, b: 255 },   // Cyan
                { r: 255, g: 140, b: 0 },   // Orange
                { r: 147, g: 112, b: 219 }, // Purple
                { r: 255, g: 215, b: 0 },   // Gold
            ];

            for (let cluster = 0; cluster < numClusters; cluster++) {
                // Grid-based positioning with slight offset for natural feel
                const col = cluster % cols;
                const row = Math.floor(cluster / cols);
                const offsetX = seededRandom(cluster * 7 + 1) * 0.4 + 0.3; // 30-70% within cell
                const offsetY = seededRandom(cluster * 11 + 2) * 0.4 + 0.3;
                const clusterCenterX = col * cellWidth + cellWidth * offsetX;
                const clusterCenterY = row * cellHeight + cellHeight * offsetY;

                // Fixed 5 lines per cluster
                const linesInCluster = 5;

                // Deterministic rotation speed based on cluster index
                const speedSeed = seededRandom(cluster * 13 + 3);
                const clusterRotationSpeed = (speedSeed * 0.0003 + 0.0001) * (cluster % 2 === 0 ? 1 : -1);

                for (let i = 0; i < linesInCluster; i++) {
                    const lineSeed = cluster * 100 + i;

                    // Distribute lines around the cluster center
                    const angleOffset = (Math.PI * 2 / linesInCluster) * i + seededRandom(lineSeed * 17) * 0.3;
                    // Radius from cluster center (deterministic variation)
                    const radiusOffset = seededRandom(lineSeed * 19) * 60 + 30;

                    // Guarantee: first 2 lines are full, next 3 are non-full
                    const isFullHeight = i < 2;

                    // Deterministic height ratio selection
                    const heightRatio = isFullHeight
                        ? 1
                        : heightRatios[Math.floor(seededRandom(lineSeed * 23) * heightRatios.length)];

                    // Deterministic color selection
                    const color = colors[Math.floor(seededRandom(lineSeed * 29) * colors.length)];

                    linesRef.current.push({
                        clusterId: cluster,
                        clusterCenterX: clusterCenterX,
                        clusterCenterY: clusterCenterY,
                        angleOffset: angleOffset,
                        radiusOffset: radiusOffset,
                        // Deterministic line length
                        length: screenDiagonal * (0.6 + seededRandom(lineSeed * 31) * 0.35),
                        opacity: seededRandom(lineSeed * 37) * 0.3 + 0.15,
                        rotationSpeed: clusterRotationSpeed + (seededRandom(lineSeed * 41) - 0.5) * 0.00005,
                        heightRatio: heightRatio,
                        isFullHeight: isFullHeight,
                        color: color,
                    });
                }
            }
        };

        const drawLine = (line: SlantedLine, time: number) => {
            // Calculate current rotation angle
            const currentAngle = line.angleOffset + time * line.rotationSpeed;

            // Position of line center (rotates around cluster center)
            const lineCenterX = line.clusterCenterX + Math.cos(currentAngle) * line.radiusOffset;
            const lineCenterY = line.clusterCenterY + Math.sin(currentAngle) * line.radiusOffset;

            // Calculate line length based on height ratio
            const actualLength = line.length * line.heightRatio;
            const halfLength = actualLength / 2;

            // Start point (top of line)
            const startX = lineCenterX - Math.cos(lineAngle) * halfLength;
            const startY = lineCenterY - Math.sin(lineAngle) * halfLength;
            // End point (bottom of line)
            const endX = lineCenterX + Math.cos(lineAngle) * halfLength;
            const endY = lineCenterY + Math.sin(lineAngle) * halfLength;

            // Draw the long diagonal line with gradient
            const gradient = ctx.createLinearGradient(startX, startY, endX, endY);
            if (line.isFullHeight) {
                // Full height lines: fade at both ends
                gradient.addColorStop(0, `rgba(60, 120, 140, 0)`);
                gradient.addColorStop(0.2, `rgba(80, 150, 170, ${line.opacity * 0.4})`);
                gradient.addColorStop(0.5, `rgba(100, 170, 190, ${line.opacity * 0.7})`);
                gradient.addColorStop(0.8, `rgba(80, 150, 170, ${line.opacity * 0.4})`);
                gradient.addColorStop(1, `rgba(60, 120, 140, 0)`);
            } else {
                // Non-full height lines: fade at top, bright at bottom
                gradient.addColorStop(0, `rgba(60, 120, 140, 0)`);
                gradient.addColorStop(0.3, `rgba(80, 150, 170, ${line.opacity * 0.5})`);
                gradient.addColorStop(0.7, `rgba(100, 170, 190, ${line.opacity * 0.8})`);
                gradient.addColorStop(1, `rgba(120, 190, 210, ${line.opacity})`);
            }

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Draw bright dot only for non-full height lines at the bottom end
            if (!line.isFullHeight) {
                const pulseAmount = Math.sin(time * 0.002 + line.clusterId * 0.5) * 0.3 + 1;
                const dotRadius = (2 + line.opacity * 2.5) * pulseAmount;

                const { r, g, b } = line.color;

                // Outer glow
                const glowGradient = ctx.createRadialGradient(endX, endY, 0, endX, endY, dotRadius * 5);
                glowGradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${line.opacity * 1.2})`);
                glowGradient.addColorStop(0.4, `rgba(${r}, ${g}, ${b}, ${line.opacity * 0.5})`);
                glowGradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

                ctx.beginPath();
                ctx.arc(endX, endY, dotRadius * 5, 0, Math.PI * 2);
                ctx.fillStyle = glowGradient;
                ctx.fill();

                // Inner bright dot (lighter version of the color)
                const coreR = Math.min(255, r + 100);
                const coreG = Math.min(255, g + 100);
                const coreB = Math.min(255, b + 100);
                ctx.beginPath();
                ctx.arc(endX, endY, dotRadius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${coreR}, ${coreG}, ${coreB}, ${Math.min(1, line.opacity + 0.6)})`;
                ctx.fill();
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            timeRef.current += 16;

            // Draw all lines
            linesRef.current.forEach((line) => {
                drawLine(line, timeRef.current);
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        resizeCanvas();
        initLines();

        // Use GSAP for smooth fade-in
        gsap.fromTo(
            canvas,
            { opacity: 0 },
            { opacity: 1, duration: 2, ease: "power2.out" }
        );

        animate();

        const handleResize = () => {
            resizeCanvas();
            initLines();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            cancelAnimationFrame(animationRef.current);
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
            style={{ background: "transparent" }}
        />
    );
}
