"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { Quote } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Testimonials() {
    const { t } = useLanguage();

    const testimonials = [
        {
            name: "Karim Benjelloun",
            role: "CEO, Riad Luxe Marrakech",
            content: "Dreamania Code transformed our online presence. Their understanding of local tourism combined with world-class tech delivered amazing results.",
            avatar: "KB"
        },
        {
            name: "Sarah Alami",
            role: "Founder, Argan Beauty Co.",
            content: "Professional, responsive, and incredibly talented. They built our e-commerce platform from scratch and sales have doubled.",
            avatar: "SA"
        },
        {
            name: "Hassan El Fassi",
            role: "Director, Atlas Tech Solutions",
            content: "The best development team in Marrakech. They delivered our complex SaaS application ahead of schedule and bug-free.",
            avatar: "HF"
        }
    ];

    return (
        <section className="py-24 bg-muted/20">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        {t("testimonials.title")}
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t("testimonials.subtitle")}
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((item, i) => (
                        <Card key={i} className="bg-background border-none shadow-lg hover:shadow-xl transition-shadow duration-300">
                            <CardContent className="pt-8 px-8 pb-8 relative">
                                <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10 rotate-180" />

                                <p className="text-muted-foreground mb-8 relative z-10 italic leading-relaxed">
                                    "{item.content}"
                                </p>

                                <div className="flex items-center gap-4">
                                    <Avatar className="h-12 w-12 border-2 border-primary/10">
                                        <AvatarFallback className="bg-primary/5 text-primary font-bold">
                                            {item.avatar}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <h4 className="font-bold text-sm">{item.name}</h4>
                                        <p className="text-xs text-primary font-medium">{item.role}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
