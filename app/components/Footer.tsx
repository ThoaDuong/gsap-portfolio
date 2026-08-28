"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

const socialLinks = [
    {
        icon: FiLinkedin,
        href: "https://www.linkedin.com/in/thoaduong",
        label: "LinkedIn",
        accentColor: "#3173c8",
    },
    {
        icon: FiMail,
        href: "mailto:kimthoa2598@gmail.com",
        label: "Gmail",
        accentColor: "#e91e63",
    },
];

export default function Footer() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-40px" });

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <motion.footer
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative py-16 px-4 overflow-hidden"
        >
            {/* Top neon divider */}
            <div className="neon-divider mb-12" />

            {/* Ambient glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[100px] bg-[#3173c8]/4 blur-[80px] rounded-full" />
            </div>

            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.12, y: -3 }}
                                className="w-12 h-12 rounded-lg glass flex items-center justify-center text-gray-500 transition-all duration-300"
                                style={{ willChange: "transform" }}
                                onMouseEnter={(e) => {
                                    const el = e.currentTarget;
                                    el.style.color = social.accentColor;
                                    el.style.borderColor = `${social.accentColor}50`;
                                    el.style.boxShadow = `0 0 16px ${social.accentColor}40, 0 0 32px ${social.accentColor}15`;
                                }}
                                onMouseLeave={(e) => {
                                    const el = e.currentTarget;
                                    el.style.color = "";
                                    el.style.borderColor = "";
                                    el.style.boxShadow = "";
                                }}
                                aria-label={social.label}
                            >
                                <social.icon className="w-5 h-5" />
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="text-gray-600 text-sm font-mono">
                        <span className="text-[#e91e63]/60">{"// "}</span>
                        © 2026 Thoa Duong. All rights reserved.
                    </div>

                    {/* Back to Top — neon secondary button */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.08, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-lg flex items-center justify-center text-white transition-all duration-300 cursor-pointer"
                        style={{
                            background: "linear-gradient(135deg, #e91e63, #c2185b)",
                            boxShadow: "0 0 16px rgba(233,30,99,0.4), 0 0 32px rgba(233,30,99,0.15)",
                        }}
                        aria-label="Back to top"
                    >
                        <FiArrowUp className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </motion.footer>
    );
}
