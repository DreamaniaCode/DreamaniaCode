"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Project } from "@/lib/data";
import { ArrowRight, Globe, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/lib/i18n/language-context";

interface ProjectCardProps {
  project: Project | any; // Allow flexibility for DB projects which might not match exact static type
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t, language } = useLanguage();
  const Icon = project.icon;

  // Select description based on language
  const description = language === 'fr'
    ? project.description_fr
    : language === 'ar'
      ? project.description_ar
      : project.description;

  return (
    <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-card to-card/80 flex flex-col h-full">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

      {/* Image Section */}
      {project.image && (
        <div className="relative w-full aspect-video overflow-hidden bg-muted">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Overlay Icon */}
          {Icon && (
            <div className="absolute top-4 right-4 w-10 h-10 bg-background/90 backdrop-blur rounded-lg flex items-center justify-center shadow-sm z-10">
              <Icon className="h-5 w-5 text-primary" />
            </div>
          )}
        </div>
      )}

      <CardHeader className="relative pb-4 flex-grow-0">
        {!project.image && Icon && (
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
            {project.title}
          </CardTitle>
          {project.price > 0 && (
            <Badge variant="secondary" className="bg-gradient-to-r from-primary/10 to-blue-600/10 border-primary/20 text-primary font-semibold">
              ${project.price.toFixed(2)}
            </Badge>
          )}
        </div>

        <CardDescription className="line-clamp-3 text-muted-foreground leading-relaxed mt-2 rtl:text-right">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="relative pb-4 flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs bg-muted/50 border-muted-foreground/20">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="relative pt-4 border-t border-border/50 gap-3 mt-auto">
        <Button asChild className="w-full group/btn">
          <Link href={project.link} target="_blank" className="gap-2">
            <Globe className="h-4 w-4" />
            {t("projects.visit")}
            <ExternalLink className="h-4 w-4 opacity-50 transition-transform group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}