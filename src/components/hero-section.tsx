"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Code, Sparkles, Send } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

import { useLanguage } from "@/lib/i18n/language-context";

export function HeroSection() {
    const { t } = useLanguage();
    const [contactInfo, setContactInfo] = useState("");

    const handleLeadSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!contactInfo) return;

        // Redirect to WhatsApp for lead gen too
        const text = `Hi, I'm interested in your services. My contact info is: ${contactInfo}`;
        const whatsappUrl = `https://wa.me/212707031614?text=${text}`;

        window.open(whatsappUrl, '_blank');
        toast.success(t("hero.lead_success") || "Redirecting to WhatsApp...");
        setContactInfo("");
    };

    return (
        <section className="relative overflow-hidden min-h-[90vh] flex items-center justify-center bg-background">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-background to-background dark:from-primary/10 opacity-70"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/20 via-background to-background opacity-60"></div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>

            <div className="relative container px-4 md:px-6 pt-20 pb-16 md:pt-32 md:pb-24">
                <div className="max-w-5xl mx-auto text-center space-y-8 md:space-y-12">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold border border-primary/20 shadow-sm backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Sparkles className="h-4 w-4" />
                        {t("hero.badge")}
                    </div>

                    {/* Main heading */}
                    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100">
                        <span className="bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                            {t("hero.title_prefix")}
                        </span>
                        <br className="hidden sm:block" />
                        <span className="bg-gradient-to-r from-primary via-blue-600 to-cyan-500 bg-clip-text text-transparent pb-2 inline-block">
                            {t("hero.title_suffix")}
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                        {t("hero.description")}
                    </p>

                    {/* Lead Gen Form */}
                    <div className="max-w-lg mx-auto mt-8 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-300">
                        <form onSubmit={handleLeadSubmit} className="flex flex-col sm:flex-row gap-3 p-1.5 bg-background/50 backdrop-blur-md rounded-xl border shadow-lg">
                            <Input
                                placeholder={t("hero.lead_placeholder")}
                                className="h-12 border-0 bg-transparent focus-visible:ring-0 text-base"
                                value={contactInfo}
                                onChange={(e) => setContactInfo(e.target.value)}
                                required
                            />
                            <Button type="submit" size="lg" className="h-12 px-8 rounded-lg shadow-md font-semibold text-base shrink-0">
                                {t("hero.lead_button")}
                                <Send className="ml-2 h-4 w-4" />
                            </Button>
                        </form>
                        <p className="text-xs text-muted-foreground mt-3 font-medium">
                            {t("hero.lead_sub")}
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 justify-center pt-8 animate-in fade-in slide-in-from-bottom-12 duration-700 delay-400">
                        <Button size="lg" className="group h-14 px-8 text-lg rounded-full" asChild>
                            <Link href="#contact">
                                {t("hero.cta_primary")}
                                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                            </Link>
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 bg-background/50 backdrop-blur-sm" asChild>
                            <Link href="#projects">
                                {t("hero.cta_secondary")}
                                <Code className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block opacity-50">
                <div className="w-1 h-16 rounded-full bg-gradient-to-b from-muted-foreground/0 via-muted-foreground/50 to-muted-foreground/0"></div>
            </div>
        </section>
    );
}
