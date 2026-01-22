"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FiMessageCircle } from "react-icons/fi";

const testimonials = [
    {
        id: 1,
        quote:
            "Matt is one of the most talented developers I've worked with. His attention to detail and ability to translate designs into pixel-perfect code is exceptional.",
        name: "Sarah Johnson",
        title: "Product Manager at Brave",
        avatar: "SJ",
    },
    {
        id: 2,
        quote:
            "Working with Matt was a pleasure. He consistently delivered high-quality work and was always willing to go the extra mile to ensure the best user experience.",
        name: "Michael Chen",
        title: "CTO at ChowNow",
        avatar: "MC",
    },
    {
        id: 3,
        quote:
            "Matt's expertise in React and TypeScript helped us build a robust and scalable application. His problem-solving skills are top-notch.",
        name: "Emily Rodriguez",
        title: "Lead Designer at New Relic",
        avatar: "ER",
    },
];

export default function TestimonialsSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px", amount: 0.2 });

    return (
        <section className="relative py-32 px-4" ref={ref} id="testimonials">
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        What People Say<span className="text-[#3173c8]">.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Feedback from colleagues and clients I&apos;ve had the pleasure of working with.
                    </p>
                </motion.div>

                {/* Testimonials Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative p-6 rounded-2xl glass group hover:border-[#3173c8]/30 transition-all duration-300"
                        >
                            {/* Quote Icon */}
                            <div className="absolute top-6 right-6 text-[#3173c8]/20">
                                <FiMessageCircle className="w-8 h-8" />
                            </div>

                            {/* Quote */}
                            <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">
                                &ldquo;{testimonial.quote}&rdquo;
                            </p>

                            {/* Author */}
                            <div className="flex items-center gap-4">
                                {/* Avatar with Glow */}
                                <div className="relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#3173c8] to-[#e91e63] rounded-full blur-sm opacity-50 group-hover:opacity-75 transition-opacity" />
                                    <div className="relative w-12 h-12 rounded-full bg-gradient-to-r from-[#3173c8] to-[#e91e63] flex items-center justify-center">
                                        <span className="text-sm font-bold text-white">
                                            {testimonial.avatar}
                                        </span>
                                    </div>
                                </div>

                                {/* Name & Title */}
                                <div>
                                    <h4 className="text-white font-medium">{testimonial.name}</h4>
                                    <p className="text-gray-500 text-sm">{testimonial.title}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
