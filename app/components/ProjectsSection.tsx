"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import Image from "next/image";

const categories = ["All", "React", "TypeScript", "Next.js", "Node.js"];

const projects = [
    {
        id: 1,
        title: "ChowNow",
        description: "Online ordering platform for restaurants. Built with React, TypeScript, and modern web technologies.",
        image: "/projects/chownow.jpg",
        tags: ["React", "TypeScript"],
        link: "https://chownow.com",
        github: null,
    },
    {
        id: 2,
        title: "New Relic",
        description: "Observability platform helping engineers monitor and debug their stack.",
        image: "/projects/newrelic.jpg",
        tags: ["React", "TypeScript", "Node.js"],
        link: "https://newrelic.com",
        github: null,
    },
    {
        id: 3,
        title: "Brave Browser",
        description: "Privacy-focused browser with built-in ad blocking and crypto rewards.",
        image: "/projects/brave.jpg",
        tags: ["React", "Next.js", "TypeScript"],
        link: "https://brave.com",
        github: null,
    },
    {
        id: 4,
        title: "EyeCue Lab",
        description: "Software agency building custom applications for startups and enterprises.",
        image: "/projects/eyecuelab.jpg",
        tags: ["React", "Node.js"],
        link: "https://eyecuelab.com",
        github: null,
    },
];

export default function ProjectsSection() {
    const [activeFilter, setActiveFilter] = useState("All");
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px", amount: 0.2 });

    const filteredProjects =
        activeFilter === "All"
            ? projects
            : projects.filter((project) => project.tags.includes(activeFilter));

    return (
        <section className="relative py-32 px-4" ref={ref} id="projects">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        My Work<span className="text-[#3173c8]">.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A selection of projects I&apos;ve worked on, from startups to enterprise companies.
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveFilter(category)}
                            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer
                ${activeFilter === category
                                    ? "bg-[#3173c8] text-[#0a0b10] glow-primary"
                                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-8">
                    <AnimatePresence mode="wait">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="group relative rounded-2xl overflow-hidden glass hover:border-[#3173c8]/30 transition-all duration-500"
                            >
                                {/* Project Image */}
                                <div className="relative h-56 overflow-hidden bg-gradient-to-br from-[#3173c8]/20 to-[#e91e63]/20">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-4xl font-bold text-white/20">{project.title}</span>
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b10] to-transparent opacity-60" />
                                </div>

                                {/* Project Info */}
                                <div className="p-6">
                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-2 py-1 text-xs font-mono text-[#3173c8] bg-[#3173c8]/10 rounded"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-[#3173c8] transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Links */}
                                    <div className="flex gap-4">
                                        {project.link && (
                                            <a
                                                href={project.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#3173c8] transition-colors"
                                            >
                                                <FiExternalLink className="w-4 h-4" />
                                                View Site
                                            </a>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#3173c8] transition-colors"
                                            >
                                                <FiGithub className="w-4 h-4" />
                                                Source
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Hover Glow Effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#3173c8]/5 to-[#e91e63]/5" />
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
