"use client";

import { useLanguage } from "@/lib/i18n/language-context";

export function AboutSection() {
    const { t } = useLanguage();
    return (
        <section id="about" className="py-24 bg-gradient-to-b from-background to-muted/20">
            <div className="container px-4 md:px-6">
                <div className="max-w-4xl mx-auto">
                    {/* Section header */}
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                                {t("about.title")}
                            </span>
                        </h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full"></div>
                    </div>

                    {/* Mission statement */}
                    <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-blue-600/5 border border-primary/20 mb-12">
                        <p className="text-lg font-medium text-foreground mb-2">
                            {t("about.mission_title")}
                        </p>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            {t("about.mission_desc")}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 text-center">
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-primary">50+</h3>
                            <p className="text-muted-foreground">{t("about.stats.projects")}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-primary">100%</h3>
                            <p className="text-muted-foreground">{t("about.stats.clients")}</p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="text-3xl font-bold text-primary">24/7</h3>
                            <p className="text-muted-foreground">{t("about.stats.support")}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
