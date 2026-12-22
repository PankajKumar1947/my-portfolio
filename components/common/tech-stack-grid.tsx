import {
  Blocks,
  Braces,
  CodeXml,
  Database,
  Layers,
  MapPin,
  Orbit,
  Route,
  SquareTerminal,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import {
  siC,
  siCplusplus,
  siDocker,
  siExpo,
  siExpress,
  siGit,
  siGithub,
  siGooglemaps,
  siJavascript,
  siMistralai,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNpm,
  siOpencode,
  siPostgresql,
  siPostman,
  siRazorpay,
  siReact,
  siShadcnui,
  siTailwindcss,
  siTanstack,
  siTurborepo,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import type { SkillCategory } from "@/types/resume.types";
import { cn } from "@/lib/utils";

const logos: Record<string, SimpleIcon> = {
  "C++": siCplusplus,
  C: siC,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  React: siReact,
  "Next.js": siNextdotjs,
  "Node.js": siNodedotjs,
  Express: siExpress,
  NestJS: siNestjs,
  Expo: siExpo,
  Turborepo: siTurborepo,
  "TanStack Query": siTanstack,
  "Tailwind CSS": siTailwindcss,
  "shadcn/ui": siShadcnui,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  "Mistral AI": siMistralai,
  "Google Maps API": siGooglemaps,
  Razorpay: siRazorpay,
  OpenCode: siOpencode,
  Git: siGit,
  GitHub: siGithub,
  Docker: siDocker,
  Postman: siPostman,
  NPM: siNpm,
};

const symbols: Record<string, LucideIcon> = {
  SQL: Database,
  BullMQ: Layers,
  WebContainers: Blocks,
  OSRM: Route,
  Nominatim: MapPin,
  "VS Code": CodeXml,
  Antigravity: Orbit,
  "OpenAI Codex": SquareTerminal,
};

const categoriesByName: Record<string, LucideIcon> = {
  Languages: Braces,
  Frameworks: Layers,
  "Technologies & Databases": Database,
  "Developer Tools": Wrench,
};

function SkillIcon({ name }: { name: string }) {
  const logo = logos[name];
  if (!logo) {
    const Icon = symbols[name] ?? Terminal;
    return (
      <Icon aria-hidden="true" size={18} className="text-muted-foreground" />
    );
  }

  const neutral = [
    siNextdotjs,
    siExpo,
    siExpress,
    siOpencode,
    siShadcnui,
    siGithub,
    siTanstack,
  ].includes(logo);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cn(
        "size-4.5 shrink-0 dark:brightness-125",
        logo === siRazorpay && "dark:fill-blue-400",
        logo === siPostgresql && "fill-sky-800 dark:fill-sky-400",
        logo === siReact && "fill-cyan-600 dark:fill-cyan-300",
        logo === siC && "fill-slate-500 dark:fill-slate-300",
      )}
      fill={neutral ? "currentColor" : `#${logo.hex}`}
    >
      <path d={logo.path} />
    </svg>
  );
}

export function TechStackGrid({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="mt-9 grid gap-4 lg:grid-cols-12 lg:gap-5">
      {categories.map(({ category, skills }) => {
        const Icon = categoriesByName[category] ?? Blocks;
        return (
          <section
            key={category}
            className={cn(
              "rounded-3xl border bg-card p-5 sm:p-7",
              category === "Languages"
                ? "lg:col-span-4"
                : category === "Frameworks"
                  ? "lg:col-span-8"
                  : "lg:col-span-6",
            )}
          >
            <div className="mb-6 flex items-center gap-3">
              <Icon
                aria-hidden="true"
                className="size-6 shrink-0 text-brand"
                strokeWidth={1.9}
              />
              <h3 className="text-xl font-semibold tracking-[-.04em] sm:text-2xl">
                {category}
              </h3>
              <span className="ml-auto font-mono text-xs text-muted-foreground">
                {String(skills.length).padStart(2, "0")}
              </span>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {skills.map(({ name }) => (
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-xl border bg-background px-3 py-2 text-sm font-medium tracking-tight"
                >
                  <SkillIcon name={name} />
                  {name}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
