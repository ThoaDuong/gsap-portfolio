"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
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

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Row 1 skills - animate from left to right
const row1Skills = [
    { icon: SiHtml5, name: "HTML5 & CSS3", color: "#E34F26" },
    { icon: SiJavascript, name: "JavaScript", color: "#F7DF1E" },
    { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
    { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
    { icon: SiMongodb, name: "MongoDB", color: "#47A248" },

];

// Row 2 skills - animate from right to left
const row2Skills = [
    { icon: SiReact, name: "React JS", color: "#61DAFB" },
    { icon: SiRedux, name: "Redux & RTK", color: "#764ABC" },
    { icon: SiVuedotjs, name: "Vue", color: "#4FC08D" },
    { icon: PiFileVueFill, name: "Vuex & Pinia", color: "#FFD859" },
    { icon: SiAngular, name: "Angular", color: "#DD0031" },
];

// Row 3 skills - animate from left to right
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
        <div className="relative p-5 md:p-6 rounded-xl bg-[#1a1a2e]/80 border border-[#2a2a4a] hover:border-[#3173c8]/50 transition-all duration-300 group">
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
        </div>
    </div>
);

interface SkillRowProps {
    skills: Skill[];
    rowRef: React.RefObject<HTMLDivElement | null>;
}

const SkillRow = ({ skills, rowRef }: SkillRowProps) => (
    <div
        ref={rowRef}
        className="flex gap-4 md:gap-6 py-3"
        style={{ width: "fit-content" }}
    >
        {skills.map((skill, index) => (
            <SkillCard key={`${skill.name}-${index}`} skill={skill} />
        ))}
    </div>
);

export default function TechnicalSkillsSection() {
    const sectionRef = useRef<HTMLDivElement>(null);
    const row1Ref = useRef<HTMLDivElement>(null);
    const row2Ref = useRef<HTMLDivElement>(null);
    const row3Ref = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const row1 = row1Ref.current;
        const row2 = row2Ref.current;
        const row3 = row3Ref.current;
        const title = titleRef.current;

        if (!section || !row1 || !row2 || !row3 || !title) return;

        // Set initial positions - rows start offset
        gsap.set(row1, { x: -200 });
        gsap.set(row2, { x: 200 });
        gsap.set(row3, { x: -200 });
        gsap.set(title, { opacity: 0, y: 30 });

        // Title animation
        gsap.to(title, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
        });

        // Row 1 - moves from left to right on scroll
        gsap.to(row1, {
            x: 300,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });

        // Row 2 - moves from right to left on scroll
        gsap.to(row2, {
            x: -300,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });

        // Row 3 - moves from left to right on scroll
        gsap.to(row3, {
            x: 300,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });

        // Cleanup
        return () => {
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative py-20 md:py-28 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-4">
                {/* Section Title */}
                <div ref={titleRef} className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 uppercase tracking-wider">
                        My Skills
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-[#e91e63] to-[#3173c8] mx-auto rounded-full" />
                </div>

                {/* Scrolling Rows Container */}
                <div className="relative space-y-6 md:space-y-8">
                    {/* Gradient overlays for smooth edges */}
                    {/* <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-[#191b27] to-transparent z-10 pointer-events-none" /> */}
                    {/* <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-[#191b27] to-transparent z-10 pointer-events-none" /> */}

                    {/* Row 1 - Left to Right */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row1Skills} rowRef={row1Ref} />
                    </div>

                    {/* Row 2 - Right to Left */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row2Skills} rowRef={row2Ref} />
                    </div>

                    {/* Row 3 - Left to Right */}
                    <div className="flex justify-center overflow-visible">
                        <SkillRow skills={row3Skills} rowRef={row3Ref} />
                    </div>
                </div>
            </div>
        </section>
    );
}
