import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Project } from "@/lib/data";
import { ArrowRight, ShoppingCart } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const Icon = project.icon;

  return (
    <Card className="flex flex-col h-full transition-all hover:shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <Icon className="h-8 w-8 text-primary" />
          <Badge variant="secondary" className="text-lg font-semibold">
            ${project.price.toFixed(2)}
          </Badge>
        </div>
        <CardTitle className="mt-2">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-between pt-4 border-t">
        <Button asChild variant="outline">
          <Link href={project.link}>
            View Project
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
        <Button asChild>
          <Link href={project.buyLink}>
            <ShoppingCart className="mr-2 h-4 w-4" />
            Buy Now
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}