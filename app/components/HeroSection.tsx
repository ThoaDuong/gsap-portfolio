"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import Image from "next/image";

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
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-white"
                    style={{ letterSpacing: "-0.02em" }}
                >
                    THOA DUONG
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 80 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                    className="mt-6 text-sm sm:text-base md:text-lg font-semibold tracking-[0.3em] text-white uppercase"
                >
                    Full-stack Developer
                </motion.p>

                {/* Avatar Image */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                    className="relative mx-auto mt-6 w-[250px] h-[250px]"
                >
                    {/* Animated floating dots */}
                    <motion.div
                        className="absolute w-3 h-3 rounded-full bg-[#EFDDCF]"
                        style={{ top: "10%", left: "5%" }}
                        animate={{
                            y: [0, -15, 0],
                            x: [0, 8, 0],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-4 h-4 rounded-full bg-[#E8D4C4]"
                        style={{ top: "20%", right: "0%" }}
                        animate={{
                            y: [0, 12, 0],
                            x: [0, -10, 0],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-2 h-2 rounded-full bg-[#F5E6DB]"
                        style={{ top: "5%", right: "25%" }}
                        animate={{
                            y: [0, 10, 0],
                            x: [0, -5, 0],
                        }}
                        transition={{
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-5 h-5 rounded-full bg-[#D9C4B0]/80"
                        style={{ bottom: "15%", left: "-5%" }}
                        animate={{
                            y: [0, -10, 0],
                            x: [0, 12, 0],
                        }}
                        transition={{
                            duration: 3.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-2.5 h-2.5 rounded-full bg-[#E5D5C5]"
                        style={{ bottom: "25%", right: "-2%" }}
                        animate={{
                            y: [0, 8, 0],
                            x: [0, -8, 0],
                        }}
                        transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-1.5 h-1.5 rounded-full bg-[#F2E3D5]"
                        style={{ top: "40%", left: "-3%" }}
                        animate={{
                            y: [0, -8, 0],
                            x: [0, 6, 0],
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                    <motion.div
                        className="absolute w-3.5 h-3.5 rounded-full bg-[#DCCCBC]/90"
                        style={{ bottom: "5%", right: "20%" }}
                        animate={{
                            y: [0, -12, 0],
                            x: [0, 5, 0],
                        }}
                        transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />

                    {/* Blob background */}
                    <Image
                        src="/images/blob-shade-bg.png"
                        alt="Hero Image"
                        width={250}
                        height={250}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-2"
                    />

                    {/* Avatar */}
                    <Image
                        src="/images/avt.png"
                        alt="Hero Image"
                        width={100}
                        height={100}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-3"
                    />
                </motion.div>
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
