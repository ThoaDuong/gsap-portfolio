"use client";

import HeroSection from "./HeroSection";
import SkillsSection from "./SkillsSection";
import TechnicalSkillsSection from "./TechnicalSkillsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import Navbar from "./Navbar";

export default function ExperienceRoot() {
    return (
        <div className="relative min-h-screen bg-[#0a0b10]">
            <Navbar />
            <main>
                <HeroSection />
                <SkillsSection />
                <TechnicalSkillsSection />
                <ExperienceSection />
                <ContactSection />
            </main>
            <Footer />
        </div>
    );
}
