import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { AnimatedDownloadIcon } from "./icons/AnimatedDownloadIcon";

/* =============================================================================
   Navigation - Swiss Editorial Technical Design System
   - Proper 3-zone responsive layout (no absolute positioning overlap or 0px mobile collapse)
   - Active section tracking with aria-current="location"
   - Accessible 44x44px touch targets & Escape key support
   ============================================================================= */

export const Navigation = () => {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const navItems = [
    { label: t("nav.about"), href: "#about" },
    { label: t("nav.experience"), href: "#experience" },
    { label: t("nav.skills"), href: "#skills" },
    { label: t("nav.projects"), href: "#projects" },
    { label: t("nav.education"), href: "#education" },
    { label: t("nav.contact"), href: "#contact" },
  ];

  const navigateToSection = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const link = event.currentTarget;
    const targetId = link.hash.slice(1);
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    setIsMobileMenuOpen(false);
    window.history.pushState(null, "", link.hash);
    requestAnimationFrame(() => {
      const heading = target.querySelector(".section-header-editorial h2") ?? target;
      heading.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "start",
      });
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollTop > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = ["about", "experience", "skills", "projects", "education", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-20% 0px -65% 0px",
        threshold: [0, 0.25, 0.5],
      },
    );

    const observeSections = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      });
    };

    const timer = setTimeout(observeSections, 300);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-40">
      <nav
        aria-label={t("nav.title")}
        className={`pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
          isScrolled || isMobileMenuOpen
            ? "bg-background border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between gap-3 h-[var(--site-header-height)]">
          {/* Left Identity */}
          <a
            href="#main-content"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              });
            }}
            className="inline-flex min-h-[44px] items-center px-1 font-display text-sm font-semibold tracking-tight text-foreground sm:text-base lg:mr-2"
          >
            UF
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={navigateToSection}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center min-h-[40px] px-3.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg ${
                    isActive
                      ? "text-foreground bg-surface-elevated border border-border-strong/60"
                      : "text-muted-foreground border border-transparent hover:text-foreground hover:bg-surface-container"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3.5 -bottom-[1px] h-[2px] bg-foreground rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right: Language Switcher, Download CV & Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
            <LanguageSwitcher />

            <a
              href="https://drive.google.com/file/d/1xCiolo4vc35d92N6LmUeDl9VOH6U4TWS/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-3 sm:px-4 py-2 rounded-lg bg-foreground text-background text-xs sm:text-sm font-medium hover:bg-foreground/90 transition-colors duration-200 cursor-pointer"
            >
              <AnimatedDownloadIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{t("nav.downloadCv")}</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              ref={menuButtonRef}
              type="button"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-border bg-surface-container text-foreground hover:bg-surface-elevated transition-colors duration-200 cursor-pointer"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="icon-motion-menu w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <div
          id="mobile-navigation-menu"
          hidden={!isMobileMenuOpen}
          className="lg:hidden absolute inset-x-0 top-full h-[calc(100dvh-var(--site-header-height)-env(safe-area-inset-top))]"
        >
          {/* Backdrop */}
          <button
            type="button"
            tabIndex={-1}
            className="absolute inset-0 w-full h-full bg-background/90 backdrop-blur-md"
            onClick={() => {
              setIsMobileMenuOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />

          {/* Menu Panel */}
          <div className="relative bg-surface border-b border-border py-3 sm:py-6 shadow-elevated max-h-full overflow-y-auto overscroll-contain">
            <div className="container mx-auto grid grid-cols-1 min-[480px]:grid-cols-2 gap-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={navigateToSection}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex items-center px-4 py-2 min-h-[48px] text-base font-medium rounded-lg border border-transparent transition-colors duration-200 ${
                      isActive
                        ? "text-foreground bg-surface-elevated border-border"
                        : "text-muted-foreground hover:text-foreground hover:bg-surface-container"
                    }`}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

