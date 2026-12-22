import { Github, Linkedin, Twitter, Mail } from "lucide-react";

import { profile } from "@/config";

const socialLinks = [
  { icon: Github, href: profile.socials.github, label: "GitHub" },
  { icon: Linkedin, href: profile.socials.linkedin, label: "LinkedIn" },
  { icon: Twitter, href: profile.socials.twitter, label: "Twitter" },
  { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
];

export function Footer() {
  return (
    <footer className="mx-auto w-[88%] max-w-[1160px] flex flex-wrap items-center justify-between gap-4 border-t py-9 text-sm">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <div className="flex gap-2">
        {socialLinks.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-2 hover:bg-accent hover:text-primary"
            aria-label={label}
          >
            <Icon size={18} />
          </a>
        ))}
      </div>
    </footer>
  );
}
