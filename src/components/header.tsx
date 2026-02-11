"use client";

<Logo className="h-10 w-auto transition-transform group-hover:scale-105" />
          </div >
        </Link >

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
      </div >
    </header >
  );
}