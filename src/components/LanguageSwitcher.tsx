import {useEffect, useRef, useState} from "react";
import {useTranslation} from "react-i18next";
import {Button} from "@/components/ui/button";
import {ChevronDown} from "lucide-react";
import BR from "country-flag-icons/react/3x2/BR";
import US from "country-flag-icons/react/3x2/US";
import ES from "country-flag-icons/react/3x2/ES";

const languages = [
    {code: "pt-BR", label: "Português", shortLabel: "PT", FlagIcon: BR},
    {code: "en", label: "English", shortLabel: "EN", FlagIcon: US},
    {code: "es", label: "Español", shortLabel: "ES", FlagIcon: ES},
];

export const LanguageSwitcher = () => {
    const {t, i18n} = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const currentLanguage =
        languages.find((lang) => lang.code === i18n.language) || languages[0];

    useEffect(() => {
        if (typeof document !== "undefined" && currentLanguage?.code) {
            document.documentElement.lang = currentLanguage.code;
        }
    }, [currentLanguage.code]);

    useEffect(() => {
        if (!isOpen) return;

        const selectedIdx = Math.max(
            0,
            languages.findIndex((lang) => lang.code === i18n.language),
        );
        requestAnimationFrame(() => {
            itemRefs.current[selectedIdx]?.focus();
        });

        const handlePointerDown = (e: PointerEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                e.preventDefault();
                setIsOpen(false);
                triggerRef.current?.focus();
                return;
            }
            if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
            e.preventDefault();
            const activeIdx = itemRefs.current.findIndex((el) => el === document.activeElement);
            const baseIdx = activeIdx >= 0 ? activeIdx : selectedIdx;
            let nextIdx = baseIdx;
            if (e.key === "ArrowDown") nextIdx = (baseIdx + 1) % languages.length;
            else if (e.key === "ArrowUp") nextIdx = (baseIdx - 1 + languages.length) % languages.length;
            else if (e.key === "Home") nextIdx = 0;
            else if (e.key === "End") nextIdx = languages.length - 1;
            itemRefs.current[nextIdx]?.focus();
        };

        document.addEventListener("pointerdown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("pointerdown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, i18n.language]);

    const changeLanguage = (langCode: string) => {
        i18n.changeLanguage(langCode);
        try {
            if (typeof window !== "undefined" && typeof window.localStorage?.setItem === "function") {
                window.localStorage.setItem("language", langCode);
            }
        } catch {
            // Ignore storage errors in private browsing
        }
        if (typeof document !== "undefined") {
            document.documentElement.lang = langCode;
        }
        setIsOpen(false);
        triggerRef.current?.focus();
    };

    return (
        <div ref={containerRef} className="relative inline-block z-10">
            <Button
                ref={triggerRef}
                type="button"
                variant="ghost"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={`${t("languageSwitcher.label")}: ${currentLanguage.label} (${currentLanguage.shortLabel})`}
                className="min-h-[44px] h-auto px-2 sm:px-3 py-1.5 gap-1.5 sm:gap-2 border border-border-strong/70 bg-surface-container hover:bg-surface-elevated text-foreground rounded-lg cursor-pointer"
            >
                <span
                    aria-hidden="true"
                    className="flex items-center justify-center icon-motion-flag w-5 h-3.5 overflow-hidden shrink-0 border border-border/60 rounded-[2px]"
                >
                    <currentLanguage.FlagIcon
                        style={{width: "100%", height: "100%", display: "block"}}
                    />
                </span>
                <span className="text-xs sm:hidden" aria-hidden="true">{currentLanguage.shortLabel}</span>
                <span className="hidden sm:inline text-sm font-medium text-foreground whitespace-nowrap">
                    {currentLanguage.label}
                </span>
                <ChevronDown className="icon-motion-dropdown w-3.5 h-3.5 text-muted-foreground shrink-0" aria-hidden="true"/>
            </Button>

            {isOpen && (
                <div
                    role="menu"
                    aria-label={t("languageSwitcher.label")}
                    className="absolute left-0 sm:left-auto sm:right-0 mt-1.5 z-50 w-44 bg-surface-elevated border border-border-strong rounded-lg p-1 shadow-elevated"
                >
                    {languages.map((lang, index) => {
                        const isSelected = i18n.language === lang.code;
                        return (
                            <button
                                key={lang.code}
                                ref={(el) => {
                                    itemRefs.current[index] = el;
                                }}
                                type="button"
                                role="menuitemradio"
                                aria-checked={isSelected}
                                onClick={() => changeLanguage(lang.code)}
                                className={`w-full min-h-[44px] cursor-pointer text-sm font-medium py-2.5 px-3 rounded-sm flex items-center justify-between transition-colors ${
                                    isSelected
                                        ? "bg-foreground text-background font-semibold"
                                        : "text-foreground hover:bg-surface-container-high"
                                }`}
                            >
                                <span className="flex items-center gap-2.5">
                                    <span
                                        aria-hidden="true"
                                        className="icon-motion-flag w-5 h-3.5 overflow-hidden flex items-center justify-center shrink-0 border border-border/50 rounded-[2px]"
                                    >
                                        <lang.FlagIcon
                                            style={{width: "100%", height: "100%", display: "block"}}
                                        />
                                    </span>
                                    <span>{lang.label}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

