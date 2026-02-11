import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ServicesSection } from "@/components/services-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { TechStack } from "@/components/tech-stack";
import { ProcessTimeline } from "@/components/process-timeline";
import { Testimonials } from "@/components/testimonials";
import { AboutSection } from "@/components/about-section";
import { ProjectsSection } from "@/components/projects-section";
import { getProjects } from "@/actions/get-projects";

export default async function Home() {
  const projects = await getProjects();
  console.log(`Loaded ${projects.length} projects from database.`);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <TechStack />
        <ServicesSection />
        <ProcessTimeline />
        <ProjectsSection projects={projects} />
        <Testimonials />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}