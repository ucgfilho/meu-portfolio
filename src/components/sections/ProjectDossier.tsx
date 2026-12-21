import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github, Maximize2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export interface ProjectModuleSlide {
  title: string;
  caption: string;
  image: string;
}

export interface HackathonSpotlight {
  badge: string;
  caption: string;
  photo: string;
  photoAlt: string;
}

export interface ProjectCaseItem {
  anchorId: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  liveUrl?: string;
  liveLabelKey?: "livePlatform" | "firefoxAddon";
  repoUrl?: string;
  modules: ProjectModuleSlide[];
  hackathon?: HackathonSpotlight;
}

interface Lightbox {
  src: string;
  alt: string;
  title: string;
  caption: string;
}

const controlBtnClass =
  "min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg border border-border-strong bg-surface-elevated text-foreground hover:bg-foreground hover:text-background hover:border-foreground cursor-pointer";

export const ProjectDossier = ({ project }: { project: ProjectCaseItem }) => {
  const { t } = useTranslation();
  const articleRef = useRef<HTMLElement | null>(null);
  const [api, setApi] = useState<CarouselApi>();
  const [active, setActive] = useState(0);
  const [preload, setPreload] = useState(false);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);
  const lightboxTriggerRef = useRef<HTMLButtonElement | null>(null);

  const total = project.modules.length;
  const current = project.modules[active];

  // Carrega os demais slides só quando o projeto se aproxima da tela.
  useEffect(() => {
    if (preload || typeof IntersectionObserver === "undefined") return;
    const node = articleRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [preload]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setActive(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  const goTo = useCallback(
    (i: number) => {
      const next = ((i % total) + total) % total;
      setActive(next);
      api?.scrollTo(next);
    },
    [api, total],
  );

  const openModulePreview = (module: ProjectModuleSlide, trigger: HTMLButtonElement) => {
    const title = `${project.name}, ${module.title}`;
    lightboxTriggerRef.current = trigger;
    setLightbox({ src: module.image, alt: title, title, caption: module.caption });
  };

  return (
    <article
      ref={articleRef}
      id={project.anchorId}
      className="arch-panel border-border-strong/70 p-4 sm:p-8"
    >
      <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-5 pb-5 sm:pb-6 border-b border-border">
        <div className="min-w-0 max-w-[62ch]">
          <h3
            id={`${project.anchorId}-heading`}
            className="text-xl sm:text-2xl font-display font-semibold text-foreground"
          >
            {project.name}
          </h3>
          <p className="mt-2 text-base text-foreground/95 leading-[1.65]">
            {project.description}
          </p>
          {project.hackathon && (
            <p className="mt-3.5 status-badge border-status-online/50 bg-status-online/10">
              <span>{project.hackathon.badge}</span>
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:shrink-0">
          {project.liveUrl && (
            <Button variant="default" size="default" className="h-auto max-w-full whitespace-normal px-3.5 sm:px-5" asChild>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby={`${project.anchorId}-heading`}
                className="group"
              >
                <span>{t(`projects.actions.${project.liveLabelKey ?? "livePlatform"}`)}</span>
                <ArrowUpRight className="w-4 h-4 icon-motion-external" aria-hidden="true" />
              </a>
            </Button>
          )}
          {project.repoUrl && (
            <Button
              variant={project.liveUrl ? "outline" : "default"}
              size="default"
              className={`h-auto max-w-full whitespace-normal px-3.5 sm:px-5 ${project.liveUrl ? "bg-surface-elevated border-border-strong" : ""}`}
              asChild
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby={`${project.anchorId}-heading`}
                className="group"
              >
                <Github className="icon-motion-github w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t("projects.actions.sourceCode")}</span>
                <ArrowUpRight className="w-4 h-4 icon-motion-external" aria-hidden="true" />
              </a>
            </Button>
          )}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 pt-5 sm:pt-6">
        {/* Capturas reais, uma por módulo */}
        <div className="lg:col-span-7 min-w-0">
          <div
            role="group"
            aria-label={`${t("projects.labels.modules")}, ${project.name}`}
            className="flex flex-wrap gap-2 mb-4"
          >
            {project.modules.map((mod, i) => (
              <button
                key={mod.title}
                type="button"
                onClick={() => goTo(i)}
                aria-pressed={i === active}
                className={`min-h-[44px] max-w-full px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium [overflow-wrap:anywhere] transition-colors cursor-pointer ${
                  i === active
                    ? "bg-foreground text-background"
                    : "bg-surface-elevated border border-border text-muted-foreground hover:text-foreground hover:border-border-strong"
                }`}
              >
                {mod.title}
              </button>
            ))}
          </div>

          <Carousel
            setApi={setApi}
            opts={{ loop: true }}
            className="border border-border-strong rounded-lg overflow-hidden bg-background"
          >
            <CarouselContent className="ml-0 [touch-action:pan-y_pinch-zoom]">
              {project.modules.map((mod, i) => (
                <CarouselItem key={mod.image} className="pl-0">
                  <button
                    type="button"
                    onClick={(event) => openModulePreview(mod, event.currentTarget)}
                    tabIndex={i === active ? 0 : -1}
                    aria-label={t("projects.actions.expandPreview", {
                      moduleName: mod.title,
                    })}
                    className="block w-full cursor-zoom-in focus-visible:-outline-offset-2"
                  >
                    <img
                      src={mod.image}
                      alt={`${project.name}, ${mod.title}`}
                      width={1440}
                      height={900}
                      loading={preload || i === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full aspect-[16/10] object-cover object-top"
                    />
                  </button>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="mt-3.5 flex flex-col sm:flex-row lg:flex-col xl:flex-row sm:items-center lg:items-stretch xl:items-center justify-between gap-3">
            <p className="text-sm sm:text-[15px] text-foreground/90 leading-relaxed max-w-[54ch]">
              {current.caption}
            </p>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto lg:self-end xl:self-auto">
              <span
                className="font-mono text-xs text-muted-foreground tabular-nums mr-1"
                aria-hidden="true"
              >
                {active + 1} / {total}
              </span>
              <button
                type="button"
                onClick={(event) => openModulePreview(current, event.currentTarget)}
                aria-label={t("projects.actions.expandPreview", {
                  moduleName: current.title,
                })}
                className={controlBtnClass}
              >
                <Maximize2 className="icon-motion-expand w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label={t("projects.actions.prevSlide", {
                  projectName: project.name,
                })}
                className={controlBtnClass}
              >
                <ChevronLeft className="icon-motion-prev w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label={t("projects.actions.nextSlide", {
                  projectName: project.name,
                })}
                className={controlBtnClass}
              >
                <ChevronRight className="icon-motion-next w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Descrição, solução e stack */}
        <div className="lg:col-span-5 min-w-0 flex flex-col justify-between gap-6">
          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-1.5">
                {t("projects.labels.description")}
              </h4>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.68] max-w-[58ch]">
                {project.problem}
              </p>
            </div>
            <div className="pt-5 border-t border-border/80">
              <h4 className="text-sm font-semibold text-foreground mb-1.5">
                {t("projects.labels.solution")}
              </h4>
              <p className="text-[15px] sm:text-base text-muted-foreground leading-[1.68] max-w-[58ch]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-border/80">
            <h4 className="text-sm font-semibold text-foreground mb-2.5">
              {t("projects.labels.stack")}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {project.hackathon && (
        <figure className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center gap-5">
          <button
            type="button"
            onClick={(event) => {
              lightboxTriggerRef.current = event.currentTarget;
              setLightbox({
                src: project.hackathon!.photo,
                alt: project.hackathon!.photoAlt,
                title: project.hackathon!.badge,
                caption: project.hackathon!.caption,
              });
            }}
            aria-label={t("projects.actions.expandPreview", {
              moduleName: project.hackathon.badge,
            })}
            className="shrink-0 w-full sm:w-52 overflow-hidden rounded-lg border border-border-strong bg-background cursor-zoom-in"
          >
            <img
              src={project.hackathon.photo}
              alt={project.hackathon.photoAlt}
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[4/3] object-cover"
            />
          </button>
          <figcaption className="text-sm sm:text-base text-foreground/90 leading-relaxed max-w-[52ch]">
            {project.hackathon.caption}
          </figcaption>
        </figure>
      )}

      <Dialog open={lightbox !== null} onOpenChange={(o) => !o && setLightbox(null)}>
        <DialogContent
          className="w-[calc(100%-2rem)] max-w-5xl max-h-[calc(100dvh-2rem)] grid-rows-[minmax(0,1fr)] overflow-hidden rounded-lg p-0 bg-background-elevated border-border-strong"
          closeLabel={t("projects.actions.closePreview")}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            lightboxTriggerRef.current?.focus({ preventScroll: true });
          }}
        >
          {lightbox && (
            <div className="flex min-w-0 flex-col overflow-y-auto overscroll-contain p-4 sm:p-6">
              <DialogTitle className="shrink-0 pr-12 text-lg leading-snug text-foreground">{lightbox.title}</DialogTitle>
              <DialogDescription className="mt-3 shrink-0 pr-10 text-sm text-muted-foreground">{lightbox.caption}</DialogDescription>
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="mt-4 w-full min-h-20 max-h-[65dvh] object-contain rounded-lg border border-border-strong bg-surface"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </article>
  );
};
