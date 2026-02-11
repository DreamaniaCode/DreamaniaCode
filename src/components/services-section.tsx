"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Laptop, Smartphone, Cloud, Palette } from "lucide-react";
import { useLanguage } from "@/lib/i18n/language-context";

export function ServicesSection() {
    const { t } = useLanguage();

    const services = [
        {
            id: "web",
            title: t("services.items.web.title"),
            description: t("services.items.web.desc"),
            icon: Laptop,
        },
        {
            id: "app",
            title: t("services.items.app.title"),
            description: t("services.items.app.desc"),
            icon: Smartphone,
        },
        {
            id: "cloud",
            title: t("services.items.cloud.title"),
            description: t("services.items.cloud.desc"),
            icon: Cloud,
        },
        {
            id: "uiux",
            title: t("services.items.uiux.title"),
            description: t("services.items.uiux.desc"),
            icon: Palette,
        },
    ];

    return (
        <section id="services" className="py-24 bg-muted/30">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                            {t("services.title")}
                        </span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t("services.subtitle")}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full mt-4"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service) => {
                        const Icon = service.icon;
                        return (
                            <Card key={service.id} className="group hover:shadow-lg transition-all duration-300 border-primary/10 hover:border-primary/30">
                                <CardHeader>
                                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <Icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <CardTitle className="mb-2">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>
                                        {service.description}
                                    </CardDescription>
                                </CardContent>
                            </Card>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
