import {useTranslation} from "react-i18next";
import {AnimatedBackground} from "@/components/AnimatedBackground";
import {Navigation} from "@/components/Navigation";
import {ScrollToTop} from "@/components/ScrollToTop";
import {HeroSection} from "@/components/sections/HeroSection";
import {AboutSection} from "@/components/sections/AboutSection";
import {ExperienceSection} from "@/components/sections/ExperienceSection";
import {SkillsSection} from "@/components/sections/SkillsSection";
import {ProjectsSection} from "@/components/sections/ProjectsSection";
import {EducationSection} from "@/components/sections/EducationSection";
import {LanguagesSection} from "@/components/sections/LanguagesSection";
import {ContactSection} from "@/components/sections/ContactSection";

const Index = () => {
    const {t} = useTranslation();

    return (
        <div className="min-h-screen relative bg-background text-foreground">
            <a
                href="#main-content"
                className="fixed left-4 top-4 z-50 inline-flex min-h-[44px] -translate-y-28 items-center rounded-lg bg-foreground px-4 py-2.5 text-sm font-semibold text-background transition-transform duration-150 focus:translate-y-0"
            >
                {t("nav.skipToContent")}
            </a>
            <AnimatedBackground/>
            <Navigation/>
            <ScrollToTop/>

            <main id="main-content">
                <HeroSection/>
                <AboutSection/>
                <ExperienceSection/>
                <SkillsSection/>
                <ProjectsSection/>
                <EducationSection/>
                <LanguagesSection/>
                <ContactSection/>
            </main>
        </div>
    );
};

export default Index;

