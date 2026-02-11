"use client";

import Link from "next/link";
import { MadeWithDyad } from "./made-with-dyad";
import { useLanguage } from "@/lib/i18n/language-context";

export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border/40 py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-16 md:flex-row px-4 md:px-6">
        <p className="text-sm text-balance text-muted-foreground text-center md:text-left">
          &copy; {new Date().getFullYear()} DREAMANIA CODE. {t("footer.rights")}
        </p>
        <div className="flex gap-4 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:text-foreground transition-colors">{t("footer.privacy")}</Link>
          <Link href="/terms" className="hover:text-foreground transition-colors">{t("footer.terms")}</Link>
        </div>
      </div>
    </footer>
  );
}