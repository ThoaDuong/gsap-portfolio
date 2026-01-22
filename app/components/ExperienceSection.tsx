"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";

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
    },
];

export default function ExperienceSection() {
    const [openId, setOpenId] = useState<number | null>(1);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px", amount: 0.1 });

    const toggleAccordion = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="relative py-32 px-4" ref={ref} id="experience">
            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Experience<span className="text-[#3173c8]">.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        My professional journey building web experiences.
                    </p>
                </motion.div>

                {/* Accordion */}
                <div className="space-y-4">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                            className="glass rounded-xl overflow-hidden"
                        >
                            {/* Header */}
                            <button
                                onClick={() => toggleAccordion(exp.id)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors cursor-pointer"
                            >
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-1 flex-wrap">
                                        <h3 className="text-xl font-semibold text-white">
                                            {exp.company}
                                            <span className="text-gray-400 font-normal text-base ml-2">
                                                | {exp.location}
                                            </span>
                                        </h3>
                                        <span className="text-xs font-mono text-[#3173c8] px-2 py-1 bg-[#3173c8]/10 rounded">
                                            {exp.period}
                                        </span>
                                    </div>
                                    <p className="text-gray-400 text-sm">{exp.role}</p>
                                </div>
                                {/* Plus/Minus Icon with rotation animation */}
                                <motion.div
                                    className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-600 text-gray-400 flex-shrink-0 ml-4"
                                    animate={{ rotate: openId === exp.id ? 180 : 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                >
                                    <span className="text-xl font-light leading-none select-none">
                                        {openId === exp.id ? "−" : "+"}
                                    </span>
                                </motion.div>
                            </button>

                            {/* Content */}
                            <AnimatePresence>
                                {openId === exp.id && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-6 pb-6 pt-2 border-t border-white/5">
                                            <p className="text-[#3173c8] text-sm italic mb-4">
                                                Project: {exp.project}
                                            </p>
                                            <ul className="space-y-3 mb-4">
                                                {exp.description.map((item, i) => (
                                                    <li
                                                        key={i}
                                                        className="text-gray-400 text-sm leading-relaxed flex items-start gap-2"
                                                    >
                                                        <span className="text-[#3173c8] mt-1.5 flex-shrink-0">•</span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                            {exp.link !== "#" && (
                                                <a
                                                    href={exp.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 text-sm text-[#3173c8] hover:text-[#3173c8]/80 transition-colors"
                                                >
                                                    <FiExternalLink className="w-4 h-4" />
                                                    Visit Website
                                                </a>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
