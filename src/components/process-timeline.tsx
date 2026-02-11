"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { Search, PenTool, Code, Rocket } from "lucide-react";

export function ProcessTimeline() {
    const { t, dir } = useLanguage();

    const steps = [
        {
            key: "discovery",
            icon: Search,
            classes: {
                bg: "bg-blue-500/10",
                text: "text-blue-500",
                border: "border-blue-500/20"
            },
            delay: "0ms"
        },
        {
            key: "strategy",
            icon: PenTool,
            classes: {
                bg: "bg-purple-500/10",
                text: "text-purple-500",
                border: "border-purple-500/20"
            },
            delay: "200ms"
        },
        {
            key: "development",
            icon: Code,
            classes: {
                bg: "bg-indigo-500/10",
                text: "text-indigo-500",
                border: "border-indigo-500/20"
            },
            delay: "400ms"
        },
        {
            key: "launch",
            icon: Rocket,
            classes: {
                bg: "bg-green-500/10",
                text: "text-green-500",
                border: "border-green-500/20"
            },
            delay: "600ms"
        },
    ];

    return (
        <section className="py-24 bg-background relative overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                            {t("process.title")}
                        </span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t("process.subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-4 gap-8 relative">
                    {/* Connector Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-green-500/20 -z-10"></div>

                    {steps.map((step, index) => (
                        <div
                            key={step.key}
                            className="relative flex flex-col items-center text-center group"
                            style={{ animationDelay: step.delay }}
                        >
                            <div className={`w-24 h-24 rounded-2xl ${step.classes.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border ${step.classes.border}`}>
                                <step.icon className={`h-10 w-10 ${step.classes.text}`} />
                            </div>

                            <div className="absolute top-12 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background border-4 border-primary z-10 hidden md:block"></div>

                            <h3 className="text-xl font-bold mb-2">
                                {t(`process.steps.${step.key}.title`)}
                            </h3>
                            <p className="text-muted-foreground leading-relaxed px-4">
                                {t(`process.steps.${step.key}.desc`)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
