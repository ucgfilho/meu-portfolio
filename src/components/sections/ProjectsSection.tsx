import { ArrowUpRight, Github } from "lucide-react";
import { useTranslation } from "react-i18next";
import { ProjectDossier, type ProjectCaseItem } from "./ProjectDossier";

/* =============================================================================
   ProjectsSection
   - Um bloco por projeto: título, links, capturas reais por módulo,
     problema, solução e stack.
   ============================================================================= */

interface ModuleText {
  title: string;
  caption: string;
}

const IMG = "/images/projects";

const MODULE_IMAGES = {
  sigdelas: ["vitrine", "rotas", "gestao", "capacitacao", "esg"],
  estudae: ["visao-geral", "ciclo", "estudar-agora", "caderno-erros", "simulados"],
  sgdoctor: ["login", "agenda", "prontuario", "assinatura", "estoque"],
  portdata: ["visao-geral", "configuracoes", "orquestracao", "resultados"],
  microsservico: ["arquitetura-openapi", "autenticacao-rbac", "catalogo-produtos"],
  xpathCatcher: ["inspecao-dom", "popup-estrategia", "firefox-addons"],
} as const;

const IMAGE_DIR = {
  sigdelas: "sigdelas",
  estudae: "estudae",
  sgdoctor: "sgdoctor",
  portdata: "portdata",
  microsservico: "microsservico",
  xpathCatcher: "xpath-catcher",
} as const;

type ProjectKey = keyof typeof MODULE_IMAGES;

export const ProjectsSection = () => {
  const { t } = useTranslation();

  const build = (
    key: ProjectKey,
    extra: Pick<
      ProjectCaseItem,
      "technologies" | "liveUrl" | "liveLabelKey" | "repoUrl" | "hackathon"
    >,
  ): ProjectCaseItem => {
    const texts = t(`projects.${key}.modules`, {
      returnObjects: true,
    }) as ModuleText[];
    return {
      anchorId: `project-${key}`,
      name: t(`projects.${key}.name`),
      description: t(`projects.${key}.description`),
      problem: t(`projects.${key}.problem`),
      solution: t(`projects.${key}.solution`),
      modules: MODULE_IMAGES[key].map((file, i) => ({
        title: texts[i].title,
        caption: texts[i].caption,
        image: `${IMG}/${IMAGE_DIR[key]}/${file}.webp`,
      })),
      ...extra,
    };
  };

  const projects: ProjectCaseItem[] = [
    build("sigdelas", {
      technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "SQLite", "Zod", "next-intl", "Docker"],
      liveUrl: "https://sigdelas.cpds.tech/",
      repoUrl: "https://github.com/Jpoao/sigDelas",
      hackathon: {
        badge: t("projects.sigdelas.badge"),
        caption: t("projects.sigdelas.hackathonCaption"),
        photo: `${IMG}/sigdelas/hackathon-btx-2026.webp`,
        photoAlt: t("projects.sigdelas.hackathonPhotoAlt"),
      },
    }),
    build("estudae", {
      technologies: ["React 19", "TypeScript", "Node.js", "Tailwind CSS", "SQLite", "MongoDB", "JWT", "Playwright"],
      liveUrl: "https://estudaeconcursos.vercel.app/",
      repoUrl: "https://github.com/ucgfilho/estudae",
    }),
    build("sgdoctor", {
      technologies: ["Laravel", "PHP", "Vue 3", "Inertia", "MySQL", "PrimeVue", "Docker", "PHPUnit", "Cypress"],
      liveUrl: "https://sgdoctor.cpds.tech/",
    }),
    build("portdata", {
      technologies: ["C#", ".NET", "TypeScript", "Puppeteer", "AWS Lambda", "Amazon S3", "Amazon SQS", "SQL Server"],
      liveUrl: "https://www.portdata.tech/",
    }),
    build("microsservico", {
      technologies: ["C#", "ASP.NET Core 10", "Entity Framework Core", "MariaDB", "JWT", "BCrypt", "Docker", "Scalar"],
      repoUrl: "https://github.com/ucgfilho/microservice-cs",
    }),
    build("xpathCatcher", {
      technologies: ["JavaScript", "WebExtensions", "XPath"],
      liveUrl: "https://addons.mozilla.org/pt-BR/firefox/addon/xpath-catcher/",
      liveLabelKey: "firefoxAddon",
    }),
  ];

  return (
    <section id="projects" className="py-12 sm:py-20 md:py-28 relative">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="section-header-editorial">
            <h2 className="section-title">{t("projects.title")}</h2>
          </div>

          <div className="space-y-6 sm:space-y-10 md:space-y-12">
            {projects.map((project) => (
              <ProjectDossier key={project.anchorId} project={project} />
            ))}
          </div>

          <div className="mt-12 arch-panel border-border-strong/70 p-4 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-base text-foreground/90">
              {t("projects.viewMoreGithub")}
            </p>
            <a
              href="https://github.com/ucgfilho"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] px-5 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors duration-200 group cursor-pointer shrink-0 w-full sm:w-auto"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
              <span>{t("projects.viewGithubButton")}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
