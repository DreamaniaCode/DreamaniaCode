import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProjectCard } from "@/components/project-card";
import { fetchDreamaniaCodeProjects } from "@/lib/github";
import { Code, Rocket, Users, Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-24 md:py-32">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent"></div>
      
      <div className="relative container px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Full-Stack Web Development Agency
          </div>
          
          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              DREAMANIA
            </span>
            <br />
            <span className="bg-gradient-to-r from-primary to-blue-600 dark:from-blue-400 dark:to-primary bg-clip-text text-transparent">
              CODE
            </span>
          </h1>
          
          {/* Description */}
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Crafting exceptional digital experiences with cutting-edge technology. 
            From concept to deployment, we build scalable solutions that drive results.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" className="group text-base px-8 py-6" asChild>
              <Link href="#projects">
                Explore Our Work
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 py-6 border-2" asChild>
              <Link href="#about">
                Learn More
                <Users className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                About Dreamania Code
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-blue-600 mx-auto rounded-full"></div>
          </div>
          
          {/* Content cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Code className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Custom Development</h3>
              <p className="text-muted-foreground leading-relaxed">
                We build tailored web applications from the ground up, ensuring your unique business requirements are met with scalable and maintainable code.
              </p>
            </div>
            
            <div className="p-8 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Rocket className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Project Starters</h3>
              <p className="text-muted-foreground leading-relaxed">
                Launch faster with our production-ready templates and boilerplates. Perfect for SaaS, e-commerce, and modern web applications.
              </p>
            </div>
          </div>
          
          {/* Mission statement */}
          <div className="text-center p-8 rounded-2xl bg-gradient-to-r from-primary/5 to-blue-600/5 border border-primary/20">
            <p className="text-lg font-medium text-foreground mb-2">
              Our Mission
            </p>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              To bridge the gap between innovative ideas and powerful digital solutions through exceptional code quality and user-centric design.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection({ projects }: { projects: any[] }) {
  return (
    <section id="projects" className="py-24">
      <div className="container px-4 md:px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our latest open-source contributions and premium project starters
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
            <h3 className="text-xl font-semibold mb-2">Projects Coming Soon</h3>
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

export default async function Home() {
  const projects = await fetchDreamaniaCodeProjects();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <ProjectsSection projects={projects} />
        <AboutSection />
      </main>
      <Footer />
    </div>
  );
}