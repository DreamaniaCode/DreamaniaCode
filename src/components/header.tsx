"use client";

import Link from "next/link";
import { ModeToggle } from "./mode-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n/language-context";
import { Logo } from "@/components/ui/logo";

export function Header({ className }: { className?: string }) {
  const { t } = useLanguage();

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      className
    )}>
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <Logo className="h-10 w-auto transition-transform group-hover:scale-105" />
          </div>
        </Link>

        <nav className="flex items-center gap-2 md:gap-6">
          <Link
            href="#services"
            className="hidden md:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("nav.services")}
          </Link>
          <Link
            href="#projects"
            className="hidden md:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("nav.projects")}
          </Link>
          <Link
            href="#about"
            className="hidden md:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            {t("nav.about")}
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors"
          >
            {t("nav.contact")}
          </Link>
          <ModeToggle />
          <LanguageSwitcher />
        </nav>
      </div>
    </header>
  );
}