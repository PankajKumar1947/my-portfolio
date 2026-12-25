import { HeroSection } from "./_components/hero-section";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  FileText,
  ChevronDown,
} from "lucide-react";

import {
  profile,
  projects,
  skillCategories,
  experiences,
  educations,
  siteConfig,
} from "@/config";
import { ContactForm } from "./_components/contact-form";
import { ProjectGrid } from "./_components/project-grid";
import { TechStackGrid } from "@/components/common/tech-stack-grid";
import { DisplayHeading } from "@/components/common/display-heading";

export const metadata = {
  title: { absolute: siteConfig.name },
  description: siteConfig.description,
};

const split = "grid gap-9 min-[801px]:grid-cols-[36%_1fr] min-[801px]:gap-[5%]";
const rows = "divide-y leading-[1.65] text-muted-foreground";
const rowTitle = "text-[21px] font-[550] tracking-[-.035em] text-foreground";
const contactRow = "mt-4 flex items-center gap-3 text-[15px]";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <div className="mx-auto w-[88%] max-w-[1160px] *:border-t *:py-[clamp(48px,6vw,88px)]">
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <DisplayHeading prefix="Selected" accent="projects" />
            <Link
              className="inline-flex items-center gap-2 text-sm font-medium hover:text-primary"
              href="/projects"
            >
              All projects <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-9">
            <ProjectGrid projects={projects.slice(0, 3)} />
          </div>
        </section>
        <section aria-labelledby="experience">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <DisplayHeading id="experience" prefix="My" accent="Experience" />
            <a
              className="inline-flex items-center gap-2 rounded-xl border border-input px-4 py-2.5 text-sm font-medium hover:bg-accent"
              href="https://drive.google.com/file/d/1O0VJfUAey8TV20q2-a189AukFDUX4MBD/view"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={17} /> View résumé <ArrowUpRight size={16} />
            </a>
          </div>
          <ol className="mt-10 sm:mt-14">
            {experiences.map((exp, index) => (
              <li key={exp.id} className="relative pb-12 last:pb-0">
                {index < experiences.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-2.5 left-[11px] h-full w-0.5 bg-border min-[801px]:top-4 min-[801px]:left-[211px]"
                  >
                    <span className="block size-full bg-brand motion-safe:supports-[animation-timeline:view()]:animate-trace-line [animation-timeline:view(block_54%_45%)]!" />
                  </span>
                )}
                <details className="group" open={index === 0}>
                  <summary className="grid cursor-pointer list-none grid-cols-[1rem_1fr_auto] items-start gap-x-4 gap-y-2 pl-1 min-[801px]:grid-cols-[11rem_1rem_1fr_auto] min-[801px]:gap-x-7 min-[801px]:pl-0 [&::-webkit-details-marker]:hidden">
                    <span className="col-[2/-1] font-mono text-xs/5 text-muted-foreground min-[801px]:col-auto min-[801px]:pt-1.5 min-[801px]:text-sm">
                      {exp.duration}
                    </span>
                    <span
                      className={`relative z-1 mt-0.5 size-4 rounded-full border-3 border-background bg-current text-brand ring-1 ring-current outline-brand/10 max-[801px]:col-start-1 max-[801px]:row-span-2 max-[801px]:row-start-1 min-[801px]:mt-2 ${index === 0 ? "outline-6" : "group-open:outline-6 group-open:animate-none motion-safe:supports-[animation-timeline:view()]:animate-mark-role [animation-timeline:view(block_54%_45%)]!"}`}
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="block text-xl font-semibold tracking-[-.04em] group-hover:text-primary sm:text-2xl">
                        {exp.role}
                      </strong>
                      <span className="mt-1 block text-sm text-muted-foreground sm:text-base">
                        {exp.company}
                      </span>
                    </span>
                    <span className="grid size-9 place-items-center rounded-full border group-open:bg-muted group-hover:border-primary group-hover:text-primary">
                      <ChevronDown
                        className="motion-safe:transition-transform group-open:rotate-180"
                        size={18}
                      />
                    </span>
                  </summary>
                  <div className="mt-5.5 ml-9 min-[801px]:mr-12 min-[801px]:ml-62">
                    <ul className="list-disc space-y-3 pl-4 text-sm leading-6 text-muted-foreground marker:text-primary sm:text-base">
                      {[exp.description].flat().map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <p className="mt-5 font-mono text-xs leading-6 text-primary">
                      {exp.technologies.join(" · ")}
                    </p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="tech-stack">
          <DisplayHeading id="tech-stack" prefix="Tech" accent="stack" />
          <TechStackGrid categories={skillCategories} />
        </section>
        <section className={split}>
          <DisplayHeading prefix="My" accent="Education" />
          <div className={rows}>
            {educations.map((edu) => (
              <div key={edu.id} className="py-6.5 first:pt-0 last:pb-0">
                <small className="mb-2.5 block font-mono text-[13px] leading-[normal]">
                  {edu.duration}
                </small>
                <h3 className={rowTitle}>{edu.degree}</h3>
                <p>{edu.institution}</p>
                <p className="mt-2 text-sm">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>
        <section
          id="contact"
          className={`${split} scroll-mt-20 md:scroll-mt-[90px]`}
        >
          <div>
            <DisplayHeading prefix="Get in" accent="touch" />
            <p className="my-6 max-w-xs text-muted-foreground">
              I’m available for freelance projects and full-time roles.
            </p>
            <a
              className={`${contactRow} hover:underline`}
              href={`mailto:${profile.email}`}
            >
              <Mail className="w-[17px] text-primary" />
              {profile.email}
            </a>
            <a
              className={`${contactRow} hover:underline`}
              href={`tel:${profile.phone}`}
            >
              <Phone className="w-[17px] text-primary" />
              {profile.phone}
            </a>
            <div className={contactRow}>
              <MapPin className="w-[17px] text-primary" />
              {profile.address}
            </div>
          </div>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
