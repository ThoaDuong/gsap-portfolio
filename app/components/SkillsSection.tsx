"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { FiCode, FiLayout } from "react-icons/fi";

const skills = [
    {
        icon: FiLayout,
        tag: "FRONTEND",
        title: "Front-end Developer",
        description:
            "Creating responsive, accessible, and performant web applications that work seamlessly across all devices.",
    },
    {
        icon: FiCode,
        tag: "FULLSTACK",
        title: "Full-stack Developer",
        description:
            "Building scalable applications with modern frameworks and best practices. TypeScript, React, Node.js, and more.",
    },
];

export default function SkillsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px", amount: 0.2 });

    return (
        <section className="relative py-32 px-4" ref={ref}>
            <div className="max-w-6xl mx-auto">
                {/* Code Block Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <div className="font-mono text-gray-500 text-sm mb-4">
                        <span className="text-[#e91e63]">&lt;</span>
                        <span className="text-[#3173c8]">html</span>
                        <span className="text-[#e91e63]">&gt;</span>
                    </div>
                    <div className="font-mono text-gray-500 text-sm pl-6 mb-4">
                        <span className="text-[#e91e63]">&lt;</span>
                        <span className="text-[#3173c8]">body</span>
                        <span className="text-[#e91e63]">&gt;</span>
                    </div>
                </motion.div>

                {/* Section Title */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="pl-12 mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        What do I do<span className="text-[#3173c8]">?</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg">
                        I'm Thoa Duong, a website developer with a passion for creating engaging and user-friendly web experiences. I specialize in crafting responsive, dynamic, and visually appealing websites.
                    </p>
                </motion.div>

                {/* Skills Grid */}
                <div className="pl-12 grid md:grid-cols-2 gap-8">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.tag}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                            className="group relative p-6 rounded-xl glass hover:border-[#3173c8]/30 transition-all duration-300"
                        >
                            {/* Icon */}
                            <div className="w-12 h-12 rounded-lg bg-[#3173c8]/10 flex items-center justify-center mb-4 group-hover:glow-primary transition-all duration-300">
                                <skill.icon className="w-6 h-6 text-[#3173c8]" />
                            </div>

                            {/* Tag */}
                            <span className="inline-block px-3 py-1 text-xs font-mono tracking-wider text-[#e91e63] bg-[#e91e63]/10 rounded-full mb-4">
                                {skill.tag}
                            </span>

                            {/* Title */}
                            <h3 className="text-xl font-semibold text-white mb-3">
                                {skill.title}
                            </h3>

                            {/* Description */}
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {skill.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Code Block Footer */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="mt-12"
                >
                    <div className="font-mono text-gray-500 text-sm pl-6 mb-4">
                        <span className="text-[#e91e63]">&lt;/</span>
                        <span className="text-[#3173c8]">body</span>
                        <span className="text-[#e91e63]">&gt;</span>
                    </div>
                    <div className="font-mono text-gray-500 text-sm">
                        <span className="text-[#e91e63]">&lt;/</span>
                        <span className="text-[#3173c8]">html</span>
                        <span className="text-[#e91e63]">&gt;</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
