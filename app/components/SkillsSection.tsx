"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FiCode, FiLayout, FiCpu, FiZap } from "react-icons/fi";

const cards = [
    {
        num: "01",
        tag: "FRONTEND",
        title: "Front-end Development",
        icon: FiLayout,
        accentColor: "#3173c8",
        description:
            "Crafting responsive, accessible, and high-performance user interfaces. Expert in modern React 19, Next.js App Router, TypeScript, and fine-tuned CSS animations.",
        bullets: ["React 19 & Next.js 16", "TypeScript & Strict Typing", "Tailwind CSS & Handcrafted Utility", "Accessibility (a11y) & SEO Integration"],
    },
    {
        num: "02",
        tag: "FULLSTACK",
        title: "Full-stack Engineering",
        icon: FiCode,
        accentColor: "#e91e63",
        description:
            "Building robust end-to-end architectures. Integrating scalable Node.js/Express APIs, database management, authentication, and cloud deployment pipelines.",
        bullets: ["Node.js & Express / NestJS", "PostgreSQL, MongoDB & Redis", "RESTful & GraphQL API Design", "GCP, Docker & Nginx Deployment"],
    },
    {
        num: "03",
        tag: "SOLUTIONS",
        title: "Technical Solutions Specialist",
        icon: FiCpu,
        accentColor: "#7ee787",
        description:
            "Solving complex tracking and data reconciliations for digital growth. Bridging technical frontend architectures with analytical data pipelines.",
        bullets: ["Google Ads & GA4 Tracking Solutions", "Custom Vanilla JS Injection Scripts", "Technical SEO & Core Web Vitals Audit", "E-commerce Data Layer Reconciliation"],
    },
    {
        num: "04",
        tag: "PERFORMANCE",
        title: "Performance & UI Architecture",
        icon: FiZap,
        accentColor: "#ffa657",
        description:
            "Optimizing bundle sizes, rendering strategies, and frame rates. Delivering buttery-smooth 60fps animations with minimal overhead.",
        bullets: ["SSR / ISR Caching Strategies", "Memory & Repaint Optimization", "Framer Motion & Smooth Motion Mechanics", "Modular Component Architecture"],
    },
];

export default function SkillsSection() {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <section id="skills" ref={containerRef} className="relative h-[320vh] bg-[#0a0b10]">
            {/* Sticky viewport */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
                {/* Background ambient glow */}
                <div className="pointer-events-none absolute inset-0 aria-hidden">
                    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-[#3173c8]/10 blur-[130px]" />
                    <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-[#e91e63]/8 blur-[110px]" />
                </div>

                {/* Section Header */}
                <div className="text-center mb-8 z-10">
                    <span className="font-mono text-xs tracking-[0.3em] text-[#e91e63] uppercase">
                        // WHAT I DO
                    </span>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white mt-2 tracking-tight">
                        Core Competencies<span className="text-[#3173c8]">.</span>
                    </h2>
                    <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto mt-2">
                        Scroll down to stack through services & expertise
                    </p>
                </div>

                {/* Stacked Cards Container */}
                <div className="relative w-full max-w-3xl h-[420px] md:h-[400px] z-20">
                    {cards.map((card, idx) => {
                        // Calculate scroll range per card
                        // Card 0: 0 -> 0.25
                        // Card 1: 0.25 -> 0.5
                        // Card 2: 0.5 -> 0.75
                        // Card 3: 0.75 -> 1.0
                        const start = idx * 0.22;
                        const end = start + 0.25;

                        // Card Y-displacement: Card 0 stays fixed at 0. Later cards slide up from 100% -> 0%
                        // eslint-disable-next-error rules
                        const y = useTransform(
                            scrollYProgress,
                            [Math.max(0, start - 0.1), start + 0.15],
                            [idx === 0 ? 0 : 350, 0]
                        );

                        // Card Scale: Card scales down slightly as subsequent cards stack over it
                        const scale = useTransform(
                            scrollYProgress,
                            [end, end + 0.2],
                            [1, 1 - (cards.length - idx) * 0.03]
                        );

                        // Card opacity for smooth entry
                        const opacity = useTransform(
                            scrollYProgress,
                            [Math.max(0, start - 0.1), start + 0.05],
                            [idx === 0 ? 1 : 0, 1]
                        );

                        return (
                            <motion.div
                                key={card.num}
                                style={{
                                    y,
                                    scale,
                                    opacity,
                                    zIndex: idx + 10,
                                    backgroundColor: "rgba(18, 20, 31, 0.92)",
                                    border: `1px solid ${card.accentColor}35`,
                                    boxShadow: `0 20px 50px rgba(0, 0, 0, 0.6), 0 0 30px ${card.accentColor}15`,
                                }}
                                className="absolute inset-0 rounded-2xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-2xl transition-shadow duration-300"
                            >
                                {/* Card Header */}
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-xl flex items-center justify-center"
                                            style={{ backgroundColor: `${card.accentColor}20` }}
                                        >
                                            <card.icon className="w-6 h-6" style={{ color: card.accentColor }} />
                                        </div>
                                        <div>
                                            <span
                                                className="text-xs font-mono tracking-widest uppercase px-2.5 py-0.5 rounded-full"
                                                style={{
                                                    color: card.accentColor,
                                                    backgroundColor: `${card.accentColor}15`,
                                                    border: `1px solid ${card.accentColor}40`,
                                                }}
                                            >
                                                {card.tag}
                                            </span>
                                            <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                                                {card.title}
                                            </h3>
                                        </div>
                                    </div>
                                    <span
                                        className="font-mono text-4xl md:text-6xl font-black opacity-20 select-none"
                                        style={{ color: card.accentColor }}
                                    >
                                        {card.num}
                                    </span>
                                </div>

                                {/* Card Description */}
                                <p className="text-gray-300 text-sm md:text-base leading-relaxed my-3 md:my-4">
                                    {card.description}
                                </p>

                                {/* Bullet points */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-white/10">
                                    {card.bullets.map((b, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs md:text-sm text-gray-400 font-mono">
                                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: card.accentColor }} />
                                            <span>{b}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
