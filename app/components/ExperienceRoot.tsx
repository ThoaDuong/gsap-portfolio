"use client";

import { useExperienceMode } from "../hooks/useExperienceMode";
import ThreeDExperience from "./ThreeDExperience";
import HeroSection from "./HeroSection";
import SkillsSection from "./SkillsSection";
import TechnicalSkillsSection from "./TechnicalSkillsSection";
// import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
// import TestimonialsSection from "./TestimonialsSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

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
