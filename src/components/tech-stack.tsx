"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import {
    Code2,
    Database,
    Globe,
    Layers,
    Layout,
    Server,
    Smartphone,
    Cpu
} from "lucide-react";

export function TechStack() {
    const { t } = useLanguage();

    const technologies = [
        { name: "Next.js", icon: Globe },
        { name: "React", icon: Code2 },
        { name: "Tailwind CSS", icon: Layout },
        { name: "TypeScript", icon: Code2 },
        { name: "Node.js", icon: Server },
        { name: "PostgreSQL", icon: Database },
        { name: "Prisma", icon: Layers },
        { name: "Flutter", icon: Smartphone },
        { name: "Docker", icon: Cpu },
    ];

    return (
        <section className="py-16 bg-muted/30 border-y border-border/50 overflow-hidden">
            <div className="container px-4 md:px-6 mb-8 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                    {t("tech_stack.title")}
                </h2>
                <p className="text-muted-foreground">
                    {t("tech_stack.subtitle")}
                </p>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
                    {technologies.map((tech, i) => (
                        <div key={i} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                            <tech.icon className="h-8 w-8" />
                            <span className="text-xl font-semibold">{tech.name}</span>
                        </div>
                    ))}
                    {technologies.map((tech, i) => (
                        <div key={`duplicate-${i}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                            <tech.icon className="h-8 w-8" />
                            <span className="text-xl font-semibold">{tech.name}</span>
                        </div>
                    ))}
                </div>

                <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 px-8 ml-8">
                    {technologies.map((tech, i) => (
                        <div key={`duplicate-2-${i}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                            <tech.icon className="h-8 w-8" />
                            <span className="text-xl font-semibold">{tech.name}</span>
                        </div>
                    ))}
                    {technologies.map((tech, i) => (
                        <div key={`duplicate-3-${i}`} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors">
                            <tech.icon className="h-8 w-8" />
                            <span className="text-xl font-semibold">{tech.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
