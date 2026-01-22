"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";

export default function HeroSection() {
    const [isHovered, setIsHovered] = useState(false);

    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: "smooth",
        });
    };

    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
            {/* Heading */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.15 }}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onClick={() => window.open("https://www.linkedin.com/in/thoaduong", "_blank")}
                className="absolute top-10 left-1/2 -translate-x-1/2 text-lg font-semibold font-sans tracking-[0.15em] cursor-pointer"
            >
                <div className="flex items-center">
                    <span className="text-white">&lt;</span>
                    <span className="text-[#3173c8]">ThoaDuong</span>

                    <AnimatePresence mode="wait">
                        {!isHovered ? (
                            <motion.span
                                key="slash-close"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-white"
                            >
                                /&gt;
                            </motion.span>
                        ) : (
                            <motion.span
                                key="onclick-reveal"
                                initial={{ opacity: 0, x: -10, width: 0 }}
                                animate={{ opacity: 1, x: 0, width: "auto" }}
                                exit={{ opacity: 0, x: -10, width: 0 }}
                                transition={{ duration: 0.5, ease: "easeOut" }}
                                className="overflow-hidden flex items-center whitespace-nowrap"
                            >
                                <span className="text-[#7ee787] ml-2">onClick</span>
                                <span className="text-white">=&#123;</span>
                                <span className="text-[#ffa657]">openLinkedIn</span>
                                <span className="text-white">&#125;</span>
                                <span className="text-white ml-2">/&gt;</span>
                            </motion.span>
                        )}
                    </AnimatePresence>
                </div>
            </motion.button>

            {/* Main Content */}
            <div className="text-center z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white"
                    style={{ letterSpacing: "-0.02em" }}
                >
                    THOA DUONG
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
                    className="mt-6 text-sm sm:text-base md:text-lg font-semibold tracking-[0.3em] text-white uppercase"
                >
                    Full-stack Developer
                </motion.p>
            </div>

            {/* Scroll Indicator */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                onClick={scrollToNext}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-[#3173c8] transition-colors cursor-pointer"
            >
                <span className="text-sm tracking-widest uppercase">Scroll</span>
                <FiChevronDown className="w-6 h-6 animate-scroll" />
            </motion.button>
        </section>
    );
}
