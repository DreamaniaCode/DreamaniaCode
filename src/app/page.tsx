import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { mockProjects } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container px-4 md:px-6 py-12">
        <section className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            DREAMANIA CODE Agency Projects
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            High-quality, production-ready web development solutions available for purchase or customization.
          </p>
        </section>
        
        <section className="py-8">
          <h2 className="text-3xl font-bold mb-6 text-center">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}