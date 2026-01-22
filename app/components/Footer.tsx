"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

const socialLinks = [
    { icon: FiLinkedin, href: "https://www.linkedin.com/in/thoaduong", label: "LinkedIn" },
    { icon: FiMail, href: "mailto:kimthoa2598@gmail.com", label: "Gmail" },
];

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="relative py-16 px-4 border-t border-white/5">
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
                                whileHover={{ scale: 1.1, y: -2 }}
                                className="w-12 h-12 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-[#3173c8] hover:border-[#3173c8]/30 transition-all duration-300"
                                aria-label={social.label}
                            >
                                <social.icon className="w-5 h-5" />
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="text-gray-500 text-sm">
                        <p>© 2026 Thoa Duong. All rights reserved.</p>
                    </div>

                    {/* Back to Top */}
                    <motion.button
                        onClick={scrollToTop}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 rounded-lg bg-[#e91e63] flex items-center justify-center text-white hover:glow-secondary transition-all duration-300 cursor-pointer"
                        aria-label="Back to top"
                    >
                        <FiArrowUp className="w-5 h-5" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
