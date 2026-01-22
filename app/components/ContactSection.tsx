"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiSend, FiCheckCircle, FiXCircle } from "react-icons/fi";

type AlertStatus = "success" | "error" | null;

export default function ContactSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "-50px", amount: 0.2 });
    const [formData, setFormData] = useState({
        message: "",
        email: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [alertStatus, setAlertStatus] = useState<AlertStatus>(null);
    const [alertMessage, setAlertMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setAlertStatus(null);

        try {
            const response = await fetch('/api/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                setAlertStatus("success");
                setAlertMessage("Message sent successfully! I'll get back to you soon.");
                setFormData({ message: "", email: "" });
            } else {
                setAlertStatus("error");
                setAlertMessage(data.error || "Failed to send message. Please try again.");
            }
        } catch {
            setAlertStatus("error");
            setAlertMessage("Network error. Please check your connection and try again.");
        } finally {
            setIsSubmitting(false);
            // Auto-hide alert after 5 seconds
            setTimeout(() => {
                setAlertStatus(null);
            }, 5000);
        }
    };

    return (
        <section className="relative py-32 px-4" ref={ref} id="contact">
            <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Get In Touch<span className="text-[#3173c8]">.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Have a project in mind or just want to say hi? I&apos;d love to hear from you.
                    </p>
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                >
                    {/* Message Field */}
                    <div className="relative">
                        <label
                            htmlFor="message"
                            className="block text-sm font-medium text-gray-400 mb-3"
                        >
                            Tell me everything
                        </label>
                        <textarea
                            id="message"
                            rows={5}
                            value={formData.message}
                            onChange={(e) =>
                                setFormData({ ...formData, message: e.target.value })
                            }
                            className="w-full px-0 py-4 bg-transparent border-b-2 border-white/10 text-white text-lg placeholder-gray-600 focus:border-[#3173c8] focus:outline-none transition-colors resize-none"
                            placeholder="What's on your mind?"
                            required
                        />
                    </div>

                    {/* Email Field */}
                    <div className="relative">
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-400 mb-3"
                        >
                            What&apos;s your email?
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            className="w-full px-0 py-4 bg-transparent border-b-2 border-white/10 text-white text-lg placeholder-gray-600 focus:border-[#3173c8] focus:outline-none transition-colors"
                            placeholder="you@example.com"
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 bg-[#3173c8] text-[#0a0b10] font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:glow-primary disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                    >
                        <span>{isSubmitting ? "Sending..." : "SEND IT"}</span>
                        <FiSend className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>

                    {/* Alert Message */}
                    <AnimatePresence>
                        {alertStatus && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: "auto" }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex items-center gap-3 p-4 rounded-lg ${alertStatus === "success"
                                    ? "bg-green-500/10 border border-green-500/30"
                                    : "bg-red-500/10 border border-red-500/30"
                                    }`}
                            >
                                {alertStatus === "success" ? (
                                    <FiCheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                ) : (
                                    <FiXCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                                )}
                                <span
                                    className={`text-sm ${alertStatus === "success"
                                        ? "text-green-400"
                                        : "text-red-400"
                                        }`}
                                >
                                    {alertMessage}
                                </span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.form>
            </div>
        </section>
    );
}
