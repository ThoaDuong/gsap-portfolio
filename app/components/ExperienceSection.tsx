"use client";

import { useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiMapPin, FiCalendar } from "react-icons/fi";

const experiences = [
    {
        id: 1,
        company: "GMAJOR",
        location: "Vietnam",
        role: "Full-stack Developer",
        period: "May 2025 - Current",
        project: "B2B Matching Platform Website",
        description: [
            "Architected a high-performance B2B platform using Next.js 14 and React 18; leveraged SSR/ISR to optimize Core Web Vitals, resulting in a 20% improvement in page load speed and SEO rankings.",
            "Engineered scalable backend services with Node.js and Redis caching, reducing API response latency by 30%. Implemented real-time features using Socket.IO for instant matching notifications.",
            "Integrated WordPress blogs as an SEO growth engine, enhancing organic reach while maximizing search engine visibility through technical SEO.",
            "Managed cloud infrastructure on Google Cloud Platform (GCP); containerized applications with Docker and configured Ubuntu/Nginx environments to ensure stable, seamless production deployments.",
        ],
        link: "#",
        accentColor: "#3173c8",
    },
    {
        id: 2,
        company: "TDCX",
        location: "onsite Malaysia",
        role: "Front-end Developer | Technical Solutions Specialist",
        period: "Sep 2022 - March 2025",
        project: "Google Ads Technical Solutions",
        description: [
            "Engineered custom Vanilla JavaScript solutions to resolve complex tracking requirements, bridging technical gaps between client website architectures and Google Ads' data demands.",
            "Performed technical SEO audits and optimized script implementation to enhance Core Web Vitals and page load performance.",
            "Reconciled data discrepancies between Google Analytics 4 tracking and backend databases; identified and rectified misconfigurations that restored conversion accuracy.",
        ],
        link: "#",
        accentColor: "#e91e63",
    },
    {
        id: 3,
        company: "TMA Solutions",
        location: "Vietnam",
        role: "Front-end Developer",
        period: "Nov 2020 - Sep 2022",
        project: "Network Device Management Website",
        description: [
            "Proactively migrated legacy AngularJS to Vue 2 component-based architecture, boosting code maintainability by 40%.",
            "Optimized Vuex state and API integrations with strict coding conventions, reducing network requests by 15% and UI bugs.",
            "Designed wireframes in Balsamiq, ensuring technical feasibility and seamless alignment with UX requirements.",
            "Authored technical documentation and conducted unit testing to guarantee high-quality code and stable feature delivery.",
        ],
        link: "#",
        accentColor: "#3173c8",
    },
    {
        id: 4,
        company: "ETOP",
        location: "Vietnam",
        role: "Full-stack Developer - Fresher",
        period: "Jul 2020 - Oct 2020",
        project: "GitHub Issues Management Website",
        description: [
            "Built a responsive dashboard using Angular 10 and Material UI to streamline multi-repository issue tracking.",
            "Developed a NestJS/GraphQL backend with PostgreSQL, integrating Webhooks for real-time GitHub synchronization and optimized data fetching efficiency.",
        ],
        link: "#",
        accentColor: "#e91e63",
    },
];

export default function ExperienceSection() {
    const [openId, setOpenId] = useState<number | null>(1);
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef(null);
    const isHeaderInView = useInView(headerRef, { once: true, margin: "-80px" });

    // Timeline line draw via scroll
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 80%", "end 20%"],
    });
    const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

    const toggleAccordion = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section ref={sectionRef} id="experience" className="relative py-32 px-4 overflow-hidden">
            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[300px] rounded-full bg-[#3173c8]/5 blur-[120px]" />
            </div>

            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    ref={headerRef}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Experience<span className="text-[#3173c8] text-glow-primary">.</span>
                    </h2>
                    <div className="neon-divider mx-auto mb-6 max-w-[160px]" />
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        My professional journey building web experiences.
                    </p>
                </motion.div>

                {/* Timeline layout */}
                <div className="relative flex gap-8">
                    {/* Animated timeline line */}
                    <div className="hidden md:flex flex-col items-center flex-shrink-0 w-6 pt-2">
                        <div className="relative w-[2px] flex-1">
                            <div className="absolute inset-0 bg-white/5 rounded-full" />
                            <motion.div
                                className="absolute inset-x-0 top-0 rounded-full origin-top"
                                style={{
                                    scaleY: lineScaleY,
                                    background: "linear-gradient(180deg, #3173c8, #e91e63, #3173c8)",
                                    boxShadow: "0 0 8px #3173c830",
                                    bottom: 0,
                                }}
                            />
                        </div>
                    </div>

                    {/* Accordion entries */}
                    <div className="flex-1 space-y-4">
                        {experiences.map((exp, index) => {
                            const isOpen = openId === exp.id;
                            const entryRef = useRef(null);
                            const isEntryInView = useInView(entryRef, { once: true, margin: "-40px", amount: 0.2 });

                            return (
                                <motion.div
                                    key={exp.id}
                                    ref={entryRef}
                                    initial={{ opacity: 0, x: -40 }}
                                    animate={isEntryInView ? { opacity: 1, x: 0 } : {}}
                                    transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                                    className="rounded-xl overflow-hidden glass transition-all duration-300"
                                    style={isOpen ? {
                                        borderColor: `${exp.accentColor}40`,
                                        boxShadow: `0 0 20px ${exp.accentColor}12, inset 0 0 20px ${exp.accentColor}05`,
                                    } : {}}
                                >
                                    {/* Timeline dot (md+) */}
                                    <div
                                        className="hidden md:block absolute left-[18px] w-3 h-3 rounded-full border-2 mt-6 -ml-[27px] transition-all duration-300"
                                        style={{
                                            borderColor: isOpen ? exp.accentColor : "rgba(255,255,255,0.2)",
                                            backgroundColor: isOpen ? exp.accentColor : "transparent",
                                            boxShadow: isOpen ? `0 0 8px ${exp.accentColor}` : "none",
                                        }}
                                    />

                                    {/* Header */}
                                    <button
                                        onClick={() => toggleAccordion(exp.id)}
                                        className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-4 mb-2 flex-wrap">
                                                <h3
                                                    className="text-xl font-semibold transition-all duration-300"
                                                    style={{ color: isOpen ? exp.accentColor : "white" }}
                                                >
                                                    {exp.company}
                                                </h3>
                                                <span
                                                    className="text-xs font-mono px-2 py-1 rounded"
                                                    style={{ color: exp.accentColor, backgroundColor: `${exp.accentColor}15`, border: `1px solid ${exp.accentColor}30` }}
                                                >
                                                    {exp.period}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 flex-wrap">
                                                <p className="text-gray-400 text-sm">{exp.role}</p>
                                                <span className="flex items-center gap-1 text-gray-600 text-xs">
                                                    <FiMapPin className="w-3 h-3" />
                                                    {exp.location}
                                                </span>
                                            </div>
                                        </div>
                                        <motion.div
                                            className="w-8 h-8 flex items-center justify-center rounded-full flex-shrink-0 ml-4 transition-all duration-300"
                                            style={{
                                                border: `1px solid ${isOpen ? exp.accentColor : "rgba(255,255,255,0.12)"}`,
                                                color: isOpen ? exp.accentColor : "#6b7280",
                                                boxShadow: isOpen ? `0 0 10px ${exp.accentColor}40` : "none",
                                            }}
                                            animate={{ rotate: isOpen ? 180 : 0 }}
                                            transition={{ duration: 0.3, ease: "easeInOut" }}
                                        >
                                            <span className="text-xl font-light leading-none select-none">
                                                {isOpen ? "−" : "+"}
                                            </span>
                                        </motion.div>
                                    </button>

                                    {/* Content */}
                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.35 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="px-6 pb-6 pt-2" style={{ borderTop: `1px solid ${exp.accentColor}20` }}>
                                                    <p className="text-sm italic mb-4 flex items-center gap-2" style={{ color: exp.accentColor }}>
                                                        <FiCalendar className="w-3.5 h-3.5 flex-shrink-0" />
                                                        Project: {exp.project}
                                                    </p>
                                                    <ul className="space-y-3 mb-4">
                                                        {exp.description.map((item, i) => (
                                                            <li key={i} className="text-gray-400 text-sm leading-relaxed flex items-start gap-2">
                                                                <span className="mt-1.5 flex-shrink-0" style={{ color: exp.accentColor }}>•</span>
                                                                <span>{item}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                    {exp.link !== "#" && (
                                                        <a href={exp.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm transition-colors" style={{ color: exp.accentColor }}>
                                                            <FiExternalLink className="w-4 h-4" />
                                                            Visit Website
                                                        </a>
                                                    )}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
