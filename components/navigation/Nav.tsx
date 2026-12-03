"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/data/dictionaries";
import type { Locale } from "@/lib/i18n";
import { ProgressSix } from "@/components/brand/ProgressSix";
import { ThemeToggle } from "./ThemeToggle";

type Props = { dict: Dictionary["nav"]; lang: Locale };

export function Nav({ dict, lang }: Props) {
  const pathname = usePathname();
  const other: Locale = lang === "fr" ? "en" : "fr";
  const otherPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${other}`) || `/${other}`;
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stone/60 bg-paper/80 backdrop-blur-md">
      <nav
        aria-label={dict.label}
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5 md:px-10"
      >
        <Link
          data-nav-wordmark
          href={`/${lang}`}
          aria-label={dict.home}
          className="font-serif text-2xl leading-none tracking-tight"
        >
          SIXX<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-7 text-sm md:flex">
          {dict.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-muted transition-colors hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <Link
            href={otherPath}
            hrefLang={other}
            aria-label={dict.switchLanguage}
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink"
          >
            <span className={lang === "fr" ? "text-ink" : ""}>FR</span>
            <span className="mx-1 opacity-50">/</span>
            <span className={lang === "en" ? "text-ink" : ""}>EN</span>
          </Link>
          <ThemeToggle toLight={dict.themeToLight} toDark={dict.themeToDark} />
          <ProgressSix label={dict.progress} />
        </div>
      </nav>
    </header>
  );
}
