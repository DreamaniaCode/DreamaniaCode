import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Project } from "@/lib/data";
import { ArrowRight, ShoppingCart, Github, ExternalLink } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;
  const isForSale = project.price > 0;

  return (
    <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-card to-card/80">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      <CardHeader className="relative pb-4">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          {isForSale ? (
            <Badge variant="secondary" className="bg-gradient-to-r from-primary/10 to-blue-600/10 border-primary/20 text-primary font-semibold">
              ${project.price.toFixed(2)}
            </Badge>
          ) : (
            <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400 border-green-500/20">
              Open Source
            </Badge>
          )}
        </div>
        <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
          {project.title}
        </CardTitle>
        <CardDescription className="line-clamp-3 text-muted-foreground leading-relaxed">
          {project.description}
        </CardDescription>
      </CardHeader>
      
      <CardContent className="relative pb-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs bg-muted/50 border-muted-foreground/20">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 3 && (
            <Badge variant="outline" className="text-xs bg-muted/50 border-muted-foreground/20">
              +{project.tags.length - 3}
            </Badge>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="relative pt-4 border-t border-border/50 gap-3">
        <Button asChild variant="outline" className="flex-1 group/btn">
          <Link href={project.link} target="_blank" className="gap-2">
            {isForSale ? (
              <>
                <ExternalLink className="h-4 w-4" />
                Details
              </>
            ) : (
              <>
                <Github className="h-4 w-4" />
                Source
              </>
            )}
          </Link>
        </Button>
        {isForSale ? (
          <Button asChild className="flex-1 group/btn">
            <Link href={project.buyLink} className="gap-2">
              <ShoppingCart className="h-4 w-4" />
              Buy
            </Link>
          </Button>
        ) : (
          <Button asChild variant="secondary" className="flex-1 group/btn">
            <Link href={project.buyLink} target="_blank" className="gap-2">
              <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
              View
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}