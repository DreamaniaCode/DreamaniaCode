"use client";

import { useLanguage } from "@/lib/i18n/language-context";
import { ProjectCard } from "@/components/project-card";
import { Code, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Project } from "@/lib/data";

interface ProjectsSectionProps {
    projects: Project[];
}

export function ProjectsSection({ projects }: { projects: any[] }) {
    const { t } = useLanguage();
    return (
        <section id="projects" className="py-24">
            <div className="container px-4 md:px-6">
                {/* Section header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                            {t("projects.title")}
                        </span>
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        {t("projects.subtitle")}
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full mt-4"></div>
                </div>

                {/* Projects grid */}
                {projects.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project, index) => (
                            <div key={project.id} className="transform transition-all duration-500" style={{ animationDelay: `${index * 100}ms` }}>
                                <ProjectCard project={project} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center p-16 rounded-2xl bg-muted/30 border border-dashed">
                        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                            <Code className="h-8 w-8 text-muted-foreground" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{t("projects.empty")}</h3>
                        <p className="text-muted-foreground mb-6">
                            We're preparing our showcase of amazing projects. Check out our GitHub in the meantime!
                        </p>
                        <Button asChild size="lg">
                            <Link href="https://github.com/DreamaniaCode" target="_blank">
                                View on GitHub
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
