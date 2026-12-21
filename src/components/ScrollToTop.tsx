import {ArrowUp} from "lucide-react";
import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";

export const ScrollToTop = () => {
    const {t} = useTranslation();
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setIsVisible(window.scrollY > 360);
        };

        window.addEventListener("scroll", toggleVisibility, {passive: true});
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    };

    if (!isVisible) {
        return null;
    }

    return (
        <button
            type="button"
            onClick={scrollToTop}
            aria-label={t("nav.scrollToTop")}
            className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 sm:bottom-6 sm:right-6 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-border-strong bg-surface-elevated/95 backdrop-blur-md text-foreground hover:bg-foreground hover:text-background cursor-pointer shadow-panel animate-fade-in"
        >
            <ArrowUp className="icon-motion-top w-4 h-4" aria-hidden="true"/>
        </button>
    );
};

