"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const NAV_LINKS = [
    { label: "About", href: "#skills" },
    { label: "Skills", href: "#tech-skills" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [activeSection, setActiveSection] = useState("");
    const [scrolled, setScrolled] = useState(false);
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Track scroll for navbar background
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Active section via IntersectionObserver
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        sections.forEach((s) => observer.observe(s));
        return () => observer.disconnect();
    }, []);

    const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Scroll progress bar */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-[2px] z-[100] origin-left"
                style={{
                    scaleX,
                    background: "linear-gradient(90deg, #3173c8, #e91e63)",
                    boxShadow: "0 0 8px #3173c8",
                }}
            />

            {/* Navbar */}
            <motion.nav
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16"
                style={{
                    background: scrolled
                        ? "rgba(10, 11, 16, 0.85)"
                        : "transparent",
                    backdropFilter: scrolled ? "blur(12px)" : "none",
                    borderBottom: scrolled ? "1px solid rgba(255,255,255,0.05)" : "none",
                    transition: "background 0.3s, border-color 0.3s, backdrop-filter 0.3s",
                }}
            >
                {/* Logo */}
                <a
                    href="#"
                    onClick={(e) => {
                        e.preventDefault();
                        window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="font-mono text-sm tracking-widest select-none cursor-pointer"
                >
                    <span className="text-[#e91e63]">&lt;</span>
                    <span className="text-[#3173c8] font-bold">TD</span>
                    <span className="text-[#e91e63]"> /&gt;</span>
                </a>

                {/* Links */}
                <ul className="hidden sm:flex items-center gap-6">
                    {NAV_LINKS.map(({ label, href }) => {
                        const sectionId = href.replace("#", "");
                        const isActive = activeSection === sectionId;
                        return (
                            <li key={label}>
                                <a
                                    href={href}
                                    onClick={(e) => scrollTo(e, href)}
                                    className="relative text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer"
                                    style={{ color: isActive ? "#3173c8" : "rgba(255,255,255,0.55)" }}
                                >
                                    {label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="absolute -bottom-0.5 left-0 right-0 h-[1px] rounded-full"
                                            style={{
                                                background: "linear-gradient(90deg, #3173c8, #e91e63)",
                                            }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </motion.nav>
        </>
    );
}
