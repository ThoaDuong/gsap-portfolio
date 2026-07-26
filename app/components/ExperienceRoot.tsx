"use client";

import dynamic from "next/dynamic";
import { useExperienceMode } from "../hooks/useExperienceMode";
import HeroSection from "./HeroSection";
import SkillsSection from "./SkillsSection";
import TechnicalSkillsSection from "./TechnicalSkillsSection";
// import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
// import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import ThreeDExperienceFallback from "./ThreeDExperienceFallback";

// Dynamically imported so 2D Fallback visitors (mobile, reduced-motion —
// the majority, per ADR-0001) never download the Three.js/R3F/drei bundle,
// and so Canvas's WebGL setup never runs during the server render pass.
const ThreeDExperience = dynamic(() => import("./ThreeDExperience"), {
    ssr: false,
    loading: ThreeDExperienceFallback,
});

export default function ExperienceRoot() {
    const mode = useExperienceMode();

    return (
        <div className="relative min-h-screen bg-[#191b27]">
            <main className="relative z-10">
                {mode === "3d" ? (
                    <ThreeDExperience />
                ) : (
                    <>
                        <HeroSection />
                        <SkillsSection />
                        <TechnicalSkillsSection />
                        {/* <ProjectsSection /> */}
                        <ExperienceSection />
                        {/* <TestimonialsSection /> */}
                        <ContactSection />
                    </>
                )}
            </main>

            <Footer />
        </div>
    );
}
