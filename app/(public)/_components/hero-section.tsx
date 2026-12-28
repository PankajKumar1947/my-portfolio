import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/config";
import { ProfileCode } from "./profile-code";

export function HeroSection() {
  return (
    <section className="relative isolate flex items-center overflow-hidden">
      {/* Subtle CSS-only dot matrix (no SVG) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] opacity-65 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,black_30%,transparent_100%)]"
      />

      <div className="mx-auto w-[88%] max-w-[1160px] pt-8 pb-12 sm:py-12 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
          {/* Left column: editorial intro & actions */}
          <div className="flex flex-col items-start text-left">
            <div className="inline-flex items-center gap-2.5 rounded-full border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-2xs">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#28aa61] opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-[#28aa61]" />
              </span>
              <span className="text-foreground">Available for work</span>
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl xl:text-6xl text-foreground">
              Hi, I’m{" "}
              <span className="block font-serif font-normal whitespace-nowrap sm:inline">
                <span className="text-brand">{profile.name}</span>.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-base text-muted-foreground leading-relaxed tracking-wide">
              I’m a{" "}
              <span className="font-medium text-foreground">
                full-stack developer
              </span>{" "}
              building high-performance web apps and AI-agentic workflows that
              help developers ship faster.
            </p>

            <p className="mt-3 max-w-lg text-sm text-muted-foreground leading-relaxed tracking-wide">
              Experienced in architecting scalable systems with Next.js,
              NestJS, and GenAI—focused on clean architecture, fast UX, and
              reliable developer tooling.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Button variant="brand" size="lg" asChild>
                <Link href="/projects">
                  View projects <ArrowRight />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="bg-card hover:-translate-y-0.5"
              >
                <a href="#contact">
                  <Mail /> Get in touch
                </a>
              </Button>
            </div>
          </div>

          {/* Right column: code terminal */}
          <ProfileCode />
        </div>
      </div>
    </section>
  );
}
