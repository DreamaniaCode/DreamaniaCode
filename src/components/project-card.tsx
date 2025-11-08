import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Project } from "@/lib/data";
import { ArrowRight, ShoppingCart, Github } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;
  const isForSale = project.price > 0;

  return (
    <Card className="flex flex-col h-full transition-all hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <Icon className="h-8 w-8 text-primary" />
          {isForSale ? (
            <Badge variant="secondary" className="text-lg font-semibold">
              ${project.price.toFixed(2)}
            </Badge>
          ) : (
            <Badge variant="secondary" className="text-sm font-medium">
              Open Source
            </Badge>
          )}
        </div>
        <CardTitle className="mt-2">{project.title}</CardTitle>
        <CardDescription className="min-h-12">{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-4 border-t">
        <Button asChild variant="outline">
          <Link href={project.link} target="_blank">
            {isForSale ? "View Details" : "View Source"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        {isForSale ? (
          <Button asChild>
            <Link href={project.buyLink}>
              <ShoppingCart className="mr-2 h-4 w-4" />
              Buy Now
            </Link>
          </Button>
        ) : (
          <Button asChild variant="secondary">
            <Link href={project.buyLink} target="_blank">
              <Github className="mr-2 h-4 w-4" />
              GitHub
            </Link>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}