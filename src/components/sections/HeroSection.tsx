import {AnimatedMailIcon} from "@/components/icons/AnimatedMailIcon";
import {Button} from "@/components/ui/button";
import {ArrowRight, Github, Linkedin} from "lucide-react";
import {GitLabIcon} from "@/components/icons/GitLabIcon";
import {useTranslation} from "react-i18next";
import {HorizonBloom} from "@/components/HorizonBloom";

/* =============================================================================
   HeroSection - Swiss Editorial Technical Design System
   - Centered composition over Horizon Bloom planetary sunrise background
   - Immediate visibility of critical identity and CTAs (no content hidden behind scroll/delay)
   - Accessible 44x44px social links and primary/secondary CTAs
   ============================================================================= */

export const HeroSection = () => {
    const {t} = useTranslation();

    const socialLinks = [
        {
            icon: Linkedin,
            motion: "icon-motion-linkedin",
            href: "https://www.linkedin.com/in/ucgfilho/",
            label: "LinkedIn",
        },
        {
            icon: Github,
            motion: "icon-motion-github",
            href: "https://github.com/ucgfilho",
            label: "GitHub",
        },
        {
            icon: GitLabIcon,
            motion: "icon-motion-gitlab",
            href: "https://gitlab.com/ucgfilho",
            label: "GitLab",
        },
    ];

    return (
        <section className="relative overflow-hidden">
            <HorizonBloom
                colors={["#F2EDE4", "#C89D54"]}
                horizon={0.84}
                curvature={1}
                tilt={0}
                sunPosition={0.15}
                sunrise={1}
                spread={0.38}
                atmosphere={0.85}
                thickness={0.9}
                rim={0.9}
                flare={0.7}
                airglow={0.35}
                clouds={0.4}
                stars={0.4}
                aurora={0.35}
                speed={0.4}
                drift={0.4}
                parallax={0.4}
                bloom={0.35}
                grain={0.2}
                interactive
                intro
                className="min-h-0"
            >
                <div className="min-h-[100svh] sm:min-h-[calc(100svh-4rem)] pt-[calc(var(--site-header-height)+env(safe-area-inset-top)+1.25rem)] pb-12 sm:pt-24 sm:pb-20 md:pt-28 md:pb-24 flex flex-col justify-center">
                    <div className="container mx-auto">
                        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                            {/* Greeting */}
                            <span className="text-sm sm:text-base font-medium text-foreground/80 mb-2">
                                {t("hero.greeting")}
                            </span>

                            {/* Name - Display Typography */}
                            <h1 className="text-display text-foreground mb-3">
                                {t("hero.name")}
                            </h1>

                            {/* Role Subtitle */}
                            <p className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-foreground/95 tracking-tight mb-4 sm:mb-5">
                                {t("hero.title")}
                            </p>

                            {/* Concrete Value Summary */}
                            <p className="max-w-2xl text-base sm:text-lg text-foreground/85 leading-relaxed mb-7 sm:mb-9">
                                {t("hero.description")}
                            </p>

                            {/* CTA Buttons */}
                            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6 sm:mb-10 w-full sm:w-auto">
                                <Button variant="default" size="lg" className="w-full sm:w-auto" asChild>
                                    <a href="#projects" className="group">
                                        <span>{t("hero.viewProjects")}</span>
                                        <ArrowRight className="w-4 h-4 icon-motion-next" aria-hidden="true"/>
                                    </a>
                                </Button>
                                <Button variant="outline" size="lg" className="w-full sm:w-auto bg-surface-container/90 border-border-strong" asChild>
                                    <a href="#contact">
                                        <span>{t("hero.contact")}</span>
                                        <AnimatedMailIcon className="w-4 h-4"/>
                                    </a>
                                </Button>
                            </div>

                            {/* Social Links */}
                            <div className="flex items-center justify-center gap-3 w-full sm:w-auto">
                                {socialLinks.map((social) => (
                                    <a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={t("hero.visitProfile", {platform: social.label})}
                                        className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-border-strong bg-surface-container/90 backdrop-blur-sm text-foreground/90 hover:text-background hover:bg-foreground hover:border-foreground cursor-pointer"
                                    >
                                        <social.icon className={`w-4 h-4 ${social.motion}`} aria-hidden="true"/>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </HorizonBloom>

            {/* Bottom fade to blend seamlessly with the section below without any border/separation */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent z-[2]"
            />
        </section>
    );
};
