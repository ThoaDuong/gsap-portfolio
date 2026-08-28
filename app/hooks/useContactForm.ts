"use client";

import { useState } from "react";

type AlertStatus = "success" | "error" | null;

// Shared by the 2D Fallback's ContactSection and the 3D Experience's
// ContactScene — ADR-0001 mandates the two experiences' *presentation*
// diverge, not their request/validation logic, so this stays one hook.
export function useContactForm() {
    const [formData, setFormData] = useState({ email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [alertStatus, setAlertStatus] = useState<AlertStatus>(null);
    const [alertMessage, setAlertMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setAlertStatus(null);

        try {
            const response = await fetch("/api/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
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

    return { formData, setFormData, isSubmitting, alertStatus, alertMessage, handleSubmit };
}
