"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Terminal, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { cn } from "@/lib/utils";
import { profile } from "@/config";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Notes", href: "/notes" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"top" | "hidden" | "compact">("top");

  React.useEffect(() => {
    let previous = window.scrollY;

    function onScroll() {
      const current = Math.max(0, window.scrollY);
      if (current === 0) {
        setMode("top");
      } else if (Math.abs(current - previous) < 8) {
        return;
      } else {
        setMode(current > previous ? "hidden" : "compact");
      }
      previous = current;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="pointer-events-none sticky top-0 z-40 h-20 md:h-[90px]">
      <header
        className={cn(
          "pointer-events-auto relative flex items-center bg-background/95 backdrop-blur-md motion-safe:transition-[height,translate] motion-safe:duration-200",
          mode === "top"
            ? "h-20 md:h-[90px]"
            : "h-16 border-b border-border/70 md:h-[72px]",
          mode === "hidden" &&
            !open &&
            "-translate-y-full has-[:focus-visible]:translate-y-0",
        )}
      >
        <nav className="mx-auto w-[88%] max-w-[1160px] flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-xl font-semibold tracking-[-.05em]"
          >
            <span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white">
              <Terminal size={23} strokeWidth={2.6} />
            </span>
            {profile.name}
          </Link>

          <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className="text-sm font-medium hover:text-primary aria-[current=page]:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 items-center gap-2 rounded-[10px] border border-input px-2.5 text-sm font-medium hover:bg-accent sm:px-4"
            >
              <Github size={18} />
              <span className="hidden sm:inline">GitHub</span>
              <ArrowUpRight size={15} className="hidden sm:block" />
            </a>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                <div className="mt-6 flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                        pathname === item.href
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </header>
    </div>
  );
}
