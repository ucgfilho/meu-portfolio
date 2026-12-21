import { Calendar, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";

/* =============================================================================
   ExperienceSection - Swiss Editorial Technical Design System
   - Split-column career ledger (4-col metadata + 8-col engineering impact statements)
   - Semantic h2 and h3 hierarchy
   ============================================================================= */

interface ExperienceItem {
  company: string;
  logo: string;
  role: string;
  location: string;
  period: string;
  isCurrent: boolean;
  responsibilities: string[];
}

export const ExperienceSection = () => {
  const { t } = useTranslation();

  const experienceItems = t("experience.items", { returnObjects: true }) as ExperienceItem[];

  return (
    <section id="experience" className="py-12 sm:py-20 md:py-28 relative">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Editorial Section Header */}
          <div className="section-header-editorial">
            <h2 className="section-title">{t("experience.title")}</h2>
          </div>

          <div className="divide-y divide-border-strong/60">
            {experienceItems.map((item, idx) => (
              <article
                key={idx}
                className="grid grid-cols-1 items-start gap-5 py-7 first:pt-2 last:pb-2 sm:gap-6 sm:py-10 lg:grid-cols-12 lg:gap-8 xl:gap-12"
              >
                {/* Left Column — Metadata & Organization */}
                <div className="min-w-0 space-y-3 lg:col-span-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex max-w-full items-start gap-1.5 font-mono text-xs text-muted-foreground">
                      <Calendar className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span className="min-w-0 [overflow-wrap:anywhere]">{item.period}</span>
                    </span>
                    {item.isCurrent && (
                      <span className="status-badge">
                        <span className="status-dot" aria-hidden="true" />
                        {t("experience.current") || "Atual"}
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <img
                      src={item.logo}
                      alt=""
                      width={80}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="h-10 w-16 shrink-0 object-contain sm:h-12 sm:w-20"
                    />
                    <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">
                      <p className="font-display text-base font-semibold leading-snug text-foreground sm:text-lg">
                        {item.company}
                      </p>
                      <p className="flex items-start gap-1.5 text-sm leading-snug text-muted-foreground">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span className="min-w-0">{item.location}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column — Role & Engineering Impact */}
                <div className="min-w-0 [overflow-wrap:anywhere] lg:col-span-8">
                  <h3 className="mb-4 font-display text-lg font-semibold text-foreground sm:mb-6 sm:text-2xl">
                    {item.role}
                  </h3>

                  <ul className="space-y-4 sm:space-y-5">
                    {item.responsibilities.map((responsibility, index) => (
                      <li key={index} className="grid grid-cols-[6px_minmax(0,1fr)] gap-3 sm:gap-4 items-start">
                        {/* unslop-anything-ignore status-dot */}
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] size-1.5 rounded-full bg-muted-foreground"
                        />
                        <p className="text-foreground/95 text-base leading-[1.75] max-w-[68ch]">
                          {responsibility}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

