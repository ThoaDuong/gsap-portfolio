"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import Image from "next/image";

const nameWords = ["THOA", "DUONG"];

export default function HeroSection() {
    const [isHovered, setIsHovered] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    // Pinned Hero transforms as user scrolls down
    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
    const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
    const blur = useTransform(scrollYProgress, [0, 0.8], ["blur(0px)", "blur(16px)"]);
    const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

    const scrollToNext = () => {
        window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    };

    return (
        <section ref={containerRef} id="hero" className="relative h-[180vh]">
            {/* Sticky Screen */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
                {/* Background Blobs */}
                <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#3173c8]/10 blur-[140px]" />
                    <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#e91e63]/8 blur-[130px]" />
                </div>

                {/* Animated Transform Container */}
                <motion.div
                    style={{ scale, opacity, filter: blur, y }}
                    className="w-full flex flex-col items-center justify-center text-center z-10"
                >
                    {/* Header LinkedIn button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        onMouseEnter={() => setIsHovered(true)}
                        onMouseLeave={() => setIsHovered(false)}
                        onClick={() => window.open("https://www.linkedin.com/in/thoaduong", "_blank")}
                        className="mb-8 text-lg font-semibold font-sans tracking-[0.15em] cursor-pointer"
                    >
                        <div className="flex items-center">
                            <span className="text-[#e91e63]">&lt;</span>
                            <span className="text-[#3173c8] text-glow-primary">ThoaDuong</span>
                            <AnimatePresence mode="wait">
                                {!isHovered ? (
                                    <motion.span key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[#e91e63]">
                                        /&gt;
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="onclick"
                                        initial={{ opacity: 0, x: -10, width: 0 }}
                                        animate={{ opacity: 1, x: 0, width: "auto" }}
                                        exit={{ opacity: 0, x: -10, width: 0 }}
                                        transition={{ duration: 0.5, ease: "easeOut" }}
                                        className="overflow-hidden flex items-center whitespace-nowrap"
                                    >
                                        <span className="text-[#7ee787] ml-2">onClick</span>
                                        <span className="text-white">&#123;</span>
                                        <span className="text-[#ffa657]">openLinkedIn</span>
                                        <span className="text-white">&#125;</span>
                                        <span className="text-[#e91e63] ml-2">/&gt;</span>
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.button>

                    {/* Main Name Header */}
                    <div className="overflow-hidden">
                        {nameWords.map((word, i) => (
                            <div key={word} className="overflow-hidden inline-block mr-4 last:mr-0">
                                <motion.span
                                    initial={{ y: "100%" }}
                                    animate={{ y: "0%" }}
                                    transition={{
                                        duration: 0.85,
                                        delay: 0.15 + i * 0.12,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="inline-block text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white text-glow-primary"
                                    style={{ letterSpacing: "-0.02em" }}
                                >
                                    {word}
                                </motion.span>
                            </div>
                        ))}
                    </div>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.9, delay: 0.45, ease: "easeOut" }}
                        className="neon-divider mx-auto mt-4 max-w-xs"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" }}
                        className="mt-6 text-sm sm:text-base md:text-lg font-semibold tracking-[0.3em] text-[#3173c8] uppercase text-glow-primary"
                    >
                        Full-stack Developer
                    </motion.p>

                    {/* Avatar */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.65, ease: "easeOut" }}
                        className="relative mt-8 w-[200px] h-[200px]"
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] h-[180px] rounded-full border border-[#3173c8]/20 animate-neon-border z-0" />
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[155px] h-[155px] rounded-full border border-[#e91e63]/10 z-0" />
                        {[
                            { size: "w-3 h-3", color: "bg-[#3173c8]", style: { top: "10%", left: "5%" }, anim: { y: [0, -12, 0] }, dur: 3 },
                            { size: "w-4 h-4", color: "bg-[#e91e63]", style: { top: "20%", right: "0%" }, anim: { y: [0, 10, 0] }, dur: 4 },
                            { size: "w-5 h-5", color: "bg-[#e91e63]/60", style: { bottom: "15%", left: "-5%" }, anim: { y: [0, -8, 0] }, dur: 3.5 },
                        ].map((dot, i) => (
                            <motion.div
                                key={i}
                                className={`absolute ${dot.size} rounded-full ${dot.color}`}
                                style={dot.style}
                                animate={dot.anim}
                                transition={{ duration: dot.dur, repeat: Infinity, ease: "easeInOut" }}
                            />
                        ))}
                        <Image src="/images/blob-shade-bg.png" alt="" width={240} height={240} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[2] opacity-80" />
                        <Image src="/images/avt.png" alt="Thoa Duong" width={95} height={95} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[3]" />
                    </motion.div>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.9 }}
                    onClick={scrollToNext}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#3173c8]/60 hover:text-[#3173c8] transition-colors cursor-pointer group z-20"
                >
                    <span className="text-xs tracking-widest uppercase group-hover:text-glow-primary transition-all">Scroll Down</span>
                    <FiChevronDown className="w-5 h-5 animate-scroll" />
                </motion.button>
            </div>
        </section>
    );
}
