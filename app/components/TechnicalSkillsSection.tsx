"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import {
    SiHtml5,
    SiCss3,
    SiJavascript,
    SiTypescript,
    SiNodedotjs,
    SiVuedotjs,
    SiReact,
    SiRedux,
    SiAngular,
    SiMongodb,
    SiTailwindcss,
    SiBootstrap,
    SiMui,
    SiSass,
    SiGit,
    SiJira,
    SiConfluence,
} from "react-icons/si";
import { FaStore } from "react-icons/fa";
import { PiFileVueFill } from "react-icons/pi";

// Row 1 skills — scroll left → right
const row1Skills = [
    { icon: SiHtml5, name: "HTML5 & CSS3", color: "#E34F26" },
    { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
    { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
    { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
    { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
];

// Row 2 skills — scroll right → left
const row2Skills = [
    { icon: SiReact, name: "React JS", color: "#61DAFB" },
    { icon: SiRedux, name: "Redux & RTK", color: "#764ABC" },
    { icon: SiVuedotjs, name: "Vue", color: "#4FC08D" },
    { icon: PiFileVueFill, name: "Vuex & Pinia", color: "#FFD859" },
    { icon: SiAngular, name: "Angular", color: "#DD0031" },
];

// Row 3 skills — scroll left → right
const row3Skills = [
    { icon: SiTailwindcss, name: "TailwindCSS", color: "#06B6D4" },
    { icon: SiBootstrap, name: "Bootstrap", color: "#7952B3" },
    { icon: SiMui, name: "Material UI", color: "#007FFF" },
    { icon: SiSass, name: "SASS & SCSS", color: "#CC6699" },
    { icon: SiGit, name: "Git & GitHub", color: "#F05032" },
];

interface Skill {
    icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
    name: string;
    color: string;
}

const SkillCard = ({ skill }: { skill: Skill }) => (
    <div className="flex-shrink-0 w-[180px] md:w-[200px]">
        <div className="relative p-5 md:p-6 rounded-xl glass border border-white/5 hover:border-[#3173c8]/40 transition-all duration-300 group">
            <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 md:w-16 md:h-16 flex items-center justify-center mb-3 md:mb-4">
                    <skill.icon
                        className="w-10 h-10 md:w-12 md:h-12 transition-transform duration-300 group-hover:scale-110"
                        style={{ color: skill.color }}
                    />
                </div>
                <span className="text-white text-xs md:text-sm font-semibold tracking-wide uppercase">
                    {skill.name}
                </span>
            </div>
            {/* Bottom accent glow on hover */}
            <div
                className="absolute bottom-0 left-4 right-4 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                style={{ background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)` }}
            />
        </div>
    </div>
);

interface SkillRowProps {
    skills: Skill[];
    x: MotionValue<number>;
}

const SkillRow = ({ skills, x }: SkillRowProps) => (
    <motion.div
        className="flex gap-4 md:gap-6 py-3"
        style={{ x, width: "fit-content" }}
    >
        {skills.map((skill, index) => (
            <SkillCard key={`${skill.name}-${index}`} skill={skill} />
        ))}
    </motion.div>
);

export default function TechnicalSkillsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    // Scroll progress tracks the section — 0 when top enters viewport, 1 when bottom leaves.
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"],
    });

    // Row 1: starts at -200px, ends at +300px (left → right)
    const x1 = useTransform(scrollYProgress, [0, 1], [-200, 300]);

    // Row 2: starts at +200px, ends at -300px (right → left)
    const x2 = useTransform(scrollYProgress, [0, 1], [200, -300]);

    // Row 3: same direction as row 1 (left → right)
    const x3 = useTransform(scrollYProgress, [0, 1], [-200, 300]);

    // Title: fades in as the section enters viewport (first 30% of scroll progress)
    const titleOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);
    const titleY = useTransform(scrollYProgress, [0, 0.25], [30, 0]);

    return (
        <section
            ref={sectionRef}
            id="tech-skills"
            className="relative py-20 md:py-28 overflow-hidden"
        >
            {/* Ambient neon glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[700px] h-[300px] rounded-full bg-[#3173c8]/4 blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-4">
                {/* Section Title */}
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    style={{ opacity: titleOpacity, y: titleY }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase tracking-wider">
                        My Skills
                    </h2>
                    <div className="neon-divider mx-auto max-w-[120px]" />
                </motion.div>

                {/* Scrolling Rows */}
                <div className="relative space-y-6 md:space-y-8">
                    {/* Gradient edge masks */}
                    <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0b10] to-transparent z-10" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0b10] to-transparent z-10" />

                    {/* Row 1 — Left to Right */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row1Skills} x={x1} />
                    </div>

                    {/* Row 2 — Right to Left */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row2Skills} x={x2} />
                    </div>

                    {/* Row 3 — Left to Right */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row3Skills} x={x3} />
                    </div>
                </div>
            </div>
        </section>
    );
}
