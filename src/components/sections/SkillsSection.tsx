import type { ComponentType } from "react";
import { useTranslation } from "react-i18next";
import { DiMsqlServer } from "react-icons/di";
import {
  SiAppium,
  SiCypress,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGithubactions,
  SiGitlab,
  SiInertia,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiJunit5,
  SiK6,
  SiLaravel,
  SiMocha,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenapiinitiative,
  SiPhp,
  SiPostgresql,
  SiPostman,
  SiPrimevue,
  SiPusher,
  SiReact,
  SiRobotframework,
  SiSelenium,
  SiSqlite,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si";
import { TbApi, TbBrandCSharp, TbBroadcast, TbShieldLock } from "react-icons/tb";
import {
  AllureIcon,
  AspNetCoreIcon,
  AwsLambdaIcon,
  AwsS3Icon,
  AwsSqsIcon,
  EntityFrameworkIcon,
  XrayIcon,
} from "../icons/TechIcons";
import { LogoLoop } from "../LogoLoop";

/* =============================================================================
   SkillsSection - Swiss Editorial Technical Design System
   - Architectural matrix with 1px structural hairlines (gap-px on bg-border)
   - Explicit focus hierarchy (featured core vs. ecosystem) & visual inheritance
   - Unique dedicated icon per technology, mirrored 1:1 in the stack marquee
   ============================================================================= */

type BrandIcon = ComponentType<{
  className?: string;
  color?: string;
  role?: string;
  "aria-hidden"?: boolean;
  "aria-label"?: string;
}>;

interface TechSpec {
  icon: BrandIcon;
  color: string;
}

const TECH_REGISTRY = {
  // Front-end
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  "Vue 3": { icon: SiVuedotjs, color: "#4FC08D" },
  "Inertia.js": { icon: SiInertia, color: "#9553E9" },
  PrimeVue: { icon: SiPrimevue, color: "#41B883" },
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#F5F5F0" },

  // Back-end
  PHP: { icon: SiPhp, color: "#777BB4" },
  Laravel: { icon: SiLaravel, color: "#FF2D20" },
  "C#": { icon: TbBrandCSharp, color: "#A87FFB" },
  ".NET": { icon: SiDotnet, color: "#7C5CFA" },
  "ASP.NET Core": { icon: AspNetCoreIcon, color: "#38BDF8" },
  "Entity Framework": { icon: EntityFrameworkIcon, color: "#C084FC" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },

  // APIs
  "APIs REST": { icon: TbApi, color: "#38BDF8" },
  OpenAPI: { icon: SiOpenapiinitiative, color: "#6BA539" },
  JWT: { icon: SiJsonwebtokens, color: "#FB015B" },
  RBAC: { icon: TbShieldLock, color: "#F59E0B" },
  "Laravel Echo": { icon: TbBroadcast, color: "#FB7185" },
  Pusher: { icon: SiPusher, color: "#A78BFA" },

  // Banco de Dados
  PostgreSQL: { icon: SiPostgresql, color: "#60A5FA" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  "SQL Server": { icon: DiMsqlServer, color: "#EF4444" },
  SQLite: { icon: SiSqlite, color: "#659AD2" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },

  // Cloud e DevOps
  Git: { icon: SiGit, color: "#F05032" },
  "GitHub Actions": { icon: SiGithubactions, color: "#2088FF" },
  "GitLab CI/CD": { icon: SiGitlab, color: "#FC6D26" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  "AWS Lambda": { icon: AwsLambdaIcon, color: "#FF9900" },
  "AWS S3": { icon: AwsS3Icon, color: "#E25444" },
  "AWS SQS": { icon: AwsSqsIcon, color: "#FF4F8B" },

  // Testes
  Cypress: { icon: SiCypress, color: "#69D3A7" },
  Postman: { icon: SiPostman, color: "#FF6C37" },
  Jest: { icon: SiJest, color: "#E11D48" },
  Selenium: { icon: SiSelenium, color: "#43B02A" },
  Appium: { icon: SiAppium, color: "#EE376D" },
  "Robot Framework": { icon: SiRobotframework, color: "#00C0B5" },
  k6: { icon: SiK6, color: "#7D64FF" },

  // Relatórios e Gestão
  Allure: { icon: AllureIcon, color: "#FF9F0A" },
  Mochawesome: { icon: SiMocha, color: "#C49A6C" },
  JUnit: { icon: SiJunit5, color: "#25A162" },
  Xray: { icon: XrayIcon, color: "#10B981" },
} as const satisfies Record<string, TechSpec>;

type TechId = keyof typeof TECH_REGISTRY;

interface TechNode {
  id: TechId;
  featured?: boolean;
}

interface SkillTrack {
  label?: string;
  items: TechNode[];
  children?: TechNode[];
}

interface SkillCategory {
  title: string;
  tracks: SkillTrack[];
}

interface SkillDomain {
  title: string;
  categories: SkillCategory[];
}

const stackLogos = (Object.keys(TECH_REGISTRY) as TechId[]).map((name) => {
  const { icon: Icon, color } = TECH_REGISTRY[name];
  return {
    node: (
      <Icon
        className="logoloop__brand-node"
        color={color}
        aria-label={name}
      />
    ),
    title: name,
  };
});

const TechBadge = ({ id, featured = false }: TechNode) => {
  const { icon: Icon, color } = TECH_REGISTRY[id];

  return (
    <li
      className={
        featured
          ? "inline-flex items-center gap-2 rounded-md bg-surface px-3 py-1.5 text-[13px] font-semibold tracking-tight text-foreground transition-colors duration-150 hover:bg-surface-elevated"
          : "inline-flex items-center gap-1.5 rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-foreground/85 transition-colors duration-150 hover:bg-surface-elevated hover:text-foreground"
      }
    >
      <Icon
        className={featured ? "h-4 w-4 shrink-0" : "h-3.5 w-3.5 shrink-0"}
        color={color}
        role="presentation"
        aria-hidden={true}
      />
      <span>{id}</span>
    </li>
  );
};

const SkillTrackBlock = ({ track }: { track: SkillTrack }) => (
  <div className="space-y-2">
    {track.label && (
      <p className="font-mono text-xs text-muted-foreground/85">
        {track.label}
      </p>
    )}
    <ul className="flex flex-wrap gap-1.5">
      {track.items.map((item) => (
        <TechBadge key={item.id} {...item} />
      ))}
    </ul>
    {track.children && track.children.length > 0 && (
      <div className="ml-3.5 flex flex-col gap-1.5 pt-1.5">
        {track.children.map((child, idx) => {
          const isFirst = idx === 0;
          const isLast = idx === track.children!.length - 1;
          return (
            <ul key={child.id} className="relative flex items-center pl-4">
              <span
                aria-hidden="true"
                className={`absolute left-0 w-px bg-border-strong/80 ${
                  isFirst ? "-top-1.5" : "top-0"
                } ${isLast ? "bottom-1/2" : "-bottom-1.5"}`}
              />
              <span
                aria-hidden="true"
                className="absolute left-0 top-1/2 h-px w-3.5 -translate-y-1/2 bg-border-strong/80"
              />
              <TechBadge {...child} />
            </ul>
          );
        })}
      </div>
    )}
  </div>
);

const CategoryColumn = ({ category }: { category: SkillCategory }) => (
  <div className="min-w-0 bg-surface-container p-5 sm:p-6">
    <h4 className="mb-4 text-sm font-semibold tracking-tight text-foreground">
      {category.title}
    </h4>
    <div className="space-y-4">
      {category.tracks.map((track, idx) => (
        <SkillTrackBlock key={track.label ?? track.items[0]?.id ?? idx} track={track} />
      ))}
    </div>
  </div>
);

export const SkillsSection = () => {
  const { t } = useTranslation();

  const developmentDomain: SkillDomain = {
    title: t("skills.groupDev"),
    categories: [
      {
        title: t("skills.frontend"),
        tracks: [
          {
            label: t("skills.subgroups.base"),
            items: [
              { id: "TypeScript", featured: true },
              { id: "JavaScript" },
            ],
          },
          {
            items: [{ id: "Vue 3", featured: true }],
            children: [{ id: "Inertia.js" }, { id: "PrimeVue" }],
          },
          {
            items: [{ id: "React", featured: true }],
            children: [{ id: "Next.js" }],
          },
        ],
      },
      {
        title: t("skills.backendApis"),
        tracks: [
          {
            items: [{ id: "PHP" }],
            children: [{ id: "Laravel", featured: true }],
          },
          {
            items: [
              { id: "C#", featured: true },
              { id: ".NET", featured: true },
            ],
            children: [{ id: "ASP.NET Core" }, { id: "Entity Framework" }],
          },
          {
            label: t("skills.subgroups.runtime"),
            items: [{ id: "Node.js" }],
          },
        ],
      },
      {
        title: t("skills.apis"),
        tracks: [
          {
            items: [{ id: "APIs REST", featured: true }],
            children: [{ id: "OpenAPI" }],
          },
          {
            label: t("skills.subgroups.security"),
            items: [{ id: "JWT" }, { id: "RBAC" }],
          },
          {
            label: t("skills.subgroups.realtime"),
            items: [{ id: "Laravel Echo" }, { id: "Pusher" }],
          },
        ],
      },
    ],
  };

  const secondaryDomains: SkillDomain[] = [
    {
      title: t("skills.groupInfra"),
      categories: [
        {
          title: t("skills.dataOrchestration"),
          tracks: [
            {
              label: t("skills.subgroups.relational"),
              items: [
                { id: "PostgreSQL", featured: true },
                { id: "MySQL", featured: true },
                { id: "SQL Server" },
                { id: "SQLite" },
              ],
            },
            {
              label: t("skills.subgroups.nosql"),
              items: [{ id: "MongoDB" }],
            },
          ],
        },
        {
          title: t("skills.cloudDevops"),
          tracks: [
            {
              items: [{ id: "Git", featured: true }],
              children: [{ id: "GitHub Actions" }, { id: "GitLab CI/CD" }],
            },
            {
              label: t("skills.subgroups.containers"),
              items: [{ id: "Docker", featured: true }],
            },
            {
              label: t("skills.subgroups.aws"),
              items: [
                { id: "AWS Lambda" },
                { id: "AWS S3" },
                { id: "AWS SQS" },
              ],
            },
          ],
        },
      ],
    },
    {
      title: t("skills.groupQuality"),
      categories: [
        {
          title: t("skills.tests"),
          tracks: [
            {
              label: t("skills.subgroups.focusTests"),
              items: [
                { id: "Cypress", featured: true },
                { id: "Postman", featured: true },
                { id: "Selenium" },
              ],
            },
            {
              label: t("skills.subgroups.unitTests"),
              items: [{ id: "Jest" }],
            },
            {
              label: t("skills.subgroups.mobileTests"),
              items: [{ id: "Appium" }, { id: "Robot Framework" }],
            },
            {
              label: t("skills.subgroups.loadTests"),
              items: [{ id: "k6" }],
            },
          ],
        },
        {
          title: t("skills.reportsManagement"),
          tracks: [
            {
              items: [
                { id: "Allure" },
                { id: "Mochawesome" },
                { id: "JUnit" },
                { id: "Xray" },
              ],
            },
          ],
        },
      ],
    },
  ];

  return (
    <section id="skills" className="py-12 sm:py-20 md:py-28 relative">
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="section-header-editorial">
            <h2 className="section-title">{t("skills.title")}</h2>
          </div>

          <div className="space-y-4">
            {/* Primary Focus Domain: Desenvolvimento */}
            <section className="overflow-hidden rounded-lg bg-border">
              <div className="bg-surface-container px-5 py-4 sm:px-6">
                <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                  {developmentDomain.title}
                </h3>
              </div>
              <div className="mt-px grid grid-cols-1 gap-px bg-border md:grid-cols-3">
                {developmentDomain.categories.map((category) => (
                  <CategoryColumn key={category.title} category={category} />
                ))}
              </div>
            </section>

            {/* Supporting Domains: Dados e Infraestrutura + Qualidade */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {secondaryDomains.map((domain) => (
                <section
                  key={domain.title}
                  className="flex flex-col overflow-hidden rounded-lg bg-border"
                >
                  <div className="bg-surface-container px-5 py-4 sm:px-6">
                    <h3 className="font-display text-xl font-semibold leading-snug text-foreground">
                      {domain.title}
                    </h3>
                  </div>
                  <div className="mt-px grid flex-1 grid-cols-1 gap-px bg-border sm:grid-cols-2">
                    {domain.categories.map((category) => (
                      <CategoryColumn key={category.title} category={category} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* All technologies strip */}
          <div className="mt-14 pt-8">
            <div className="flex items-center justify-between gap-4 mb-6">
              <p className="text-sm font-medium text-muted-foreground">
                {t("skills.allTechnologies")}
              </p>
            </div>
            <div className="relative overflow-hidden py-3">
              <LogoLoop
                logos={stackLogos}
                speed={65}
                direction="left"
                logoHeight={32}
                gap={48}
                hoverSpeed={0}
                scaleOnHover
                fadeOut
                ariaLabel={t("skills.allTechnologies")}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
