import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { fetchDreamaniaCodeProjects } from "@/lib/github";
import { Code, Rocket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function HeroSection() {
  return (
    <section className="py-20 md:py-32 text-center bg-muted/20 rounded-xl mb-16">
      <div className="container px-4 md:px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 dark:from-primary dark:to-blue-400">
          DREAMANIA CODE
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-8">
          Building high-performance, full-stack web solutions and selling production-ready project starters.
        </p>
        <div className="flex justify-center space-x-4">
          <Button size="lg" asChild>
            <Link href="#projects">
              View Projects <Rocket className="ml-2 h-5 w-5" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="#about">
              About Us <Users className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16">
      <div className="container px-4 md:px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Who is Dreamania Code?
        </h2>
        <div className="max-w-4xl mx-auto text-lg space-y-6 text-muted-foreground">
          <p>
            Dreamania Code is a full-stack web development agency specializing in modern, scalable, and elegant digital solutions. We focus on delivering exceptional user experiences and robust backend architecture using the latest technologies like Next.js, TypeScript, and Tailwind CSS.
          </p>
          <p>
            We offer two main services: custom development for unique business needs, and a curated marketplace of production-ready project starters (like SaaS templates and e-commerce platforms) that you can purchase and launch instantly.
          </p>
          <p className="font-semibold text-foreground flex items-center justify-center pt-4">
            <Code className="mr-2 h-5 w-5" /> Code quality and performance are our top priorities.
          </p>
        </div>
      </div>
    </section>
  );
}


export default async function Home() {
  const projects = await fetchDreamaniaCodeProjects();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        
        <section id="projects" className="container px-4 md:px-6 py-12">
          <h2 className="text-4xl font-bold mb-10 text-center">Our Open Source Projects</h2>
          
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center p-10 border rounded-lg bg-muted/50">
              <p className="text-lg text-muted-foreground">
                We are currently curating our featured projects. Check out our GitHub profile for more!
              </p>
              <Button asChild className="mt-4">
                <Link href="https://github.com/DreamaniaCode" target="_blank">
                  Visit GitHub
                </Link>
              </Button>
            </div>
          )}
        </section>

        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}