"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { FiSend, FiCheckCircle, FiXCircle } from "react-icons/fi";

type AlertStatus = "success" | "error" | null;

export default function ContactSection() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px", amount: 0.15 });
    const [formData, setFormData] = useState({
        message: "",
        email: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [alertStatus, setAlertStatus] = useState<AlertStatus>(null);
    const [alertMessage, setAlertMessage] = useState("");
    const [focusedField, setFocusedField] = useState<"message" | "email" | null>(null);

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
            setTimeout(() => {
                setAlertStatus(null);
            }, 5000);
        }
    };

    return (
        <section className="relative py-32 px-4 overflow-hidden" ref={ref} id="contact">
            {/* Ambient neon glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute top-1/4 right-1/4 w-[400px] h-[300px] rounded-full bg-[#e91e63]/5 blur-[120px]" />
                <div className="absolute bottom-0 left-1/3 w-[300px] h-[200px] rounded-full bg-[#3173c8]/5 blur-[100px]" />
            </div>

            <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                        Get In Touch<span className="text-[#3173c8] text-glow-primary">.</span>
                    </h2>
                    <div className="neon-divider mx-auto mb-6 max-w-[160px]" />
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Have a project in mind or just want to say hi? I&apos;d love to hear from you.
                    </p>
                </motion.div>

                {/* Contact Form */}
                <motion.form
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
                    onSubmit={handleSubmit}
                    className="space-y-8"
                >
                    {/* Message Field */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } } }} className="relative">
                        <label
                            htmlFor="contact-message"
                            className="block text-sm font-medium text-gray-400 mb-3 font-mono tracking-wide"
                        >
                            <span className="text-[#e91e63]">// </span>Tell me everything
                        </label>
                        <textarea
                            id="contact-message"
                            rows={5}
                            value={formData.message}
                            onChange={(e) =>
                                setFormData({ ...formData, message: e.target.value })
                            }
                            onFocus={() => setFocusedField("message")}
                            onBlur={() => setFocusedField(null)}
                            className="w-full px-0 py-4 bg-transparent text-white text-lg placeholder-gray-700 focus:outline-none transition-colors resize-none"
                            placeholder="What's on your mind?"
                            style={{
                                borderBottom: `2px solid ${
                                    focusedField === "message"
                                        ? "#3173c8"
                                        : "rgba(255,255,255,0.08)"
                                }`,
                                boxShadow:
                                    focusedField === "message"
                                        ? "0 2px 12px rgba(49,115,200,0.25)"
                                        : "none",
                            }}
                            required
                        />
                    </motion.div>

                    {/* Email Field */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } } }} className="relative">
                        <label
                            htmlFor="contact-email"
                            className="block text-sm font-medium text-gray-400 mb-3 font-mono tracking-wide"
                        >
                            <span className="text-[#e91e63]">// </span>What&apos;s your email?
                        </label>
                        <input
                            type="email"
                            id="contact-email"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            onFocus={() => setFocusedField("email")}
                            onBlur={() => setFocusedField(null)}
                            className="w-full px-0 py-4 bg-transparent text-white text-lg placeholder-gray-700 focus:outline-none transition-colors"
                            style={{
                                borderBottom: `2px solid ${
                                    focusedField === "email"
                                        ? "#3173c8"
                                        : "rgba(255,255,255,0.08)"
                                }`,
                                boxShadow:
                                    focusedField === "email"
                                        ? "0 2px 12px rgba(49,115,200,0.25)"
                                        : "none",
                            }}
                            placeholder="you@example.com"
                            required
                        />
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="group relative inline-flex items-center gap-3 px-8 py-4 text-[#0a0b10] font-semibold rounded-lg overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        style={{
                            background: "linear-gradient(135deg, #3173c8, #5b9bd5)",
                            boxShadow: "0 0 20px rgba(49,115,200,0.3), 0 0 40px rgba(49,115,200,0.1)",
                        }}
                    >
                        {/* Animated inner shimmer */}
                        <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                        <span className="relative">{isSubmitting ? "Sending..." : "SEND IT"}</span>
                        <FiSend className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>

                    {/* Alert Message */}
                    <AnimatePresence>
                        {alertStatus && (
                            <motion.div
                                initial={{ opacity: 0, y: -10, height: 0 }}
                                animate={{ opacity: 1, y: 0, height: "auto" }}
                                exit={{ opacity: 0, y: -10, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className={`flex items-center gap-3 p-4 rounded-lg ${
                                    alertStatus === "success"
                                        ? "bg-green-500/8 border border-green-500/25"
                                        : "bg-red-500/8 border border-red-500/25"
                                }`}
                            >
                                {alertStatus === "success" ? (
                                    <FiCheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                                ) : (
                                    <FiXCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                                )}
                                <span
                                    className={`text-sm ${
                                        alertStatus === "success" ? "text-green-400" : "text-red-400"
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
