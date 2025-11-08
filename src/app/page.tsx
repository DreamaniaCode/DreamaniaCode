import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container px-4 md:px-6 py-12">
        <section className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            DREAMANIA CODE Portfolio
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Showcasing our latest projects and technical expertise.
          </p>
        </section>
        
        {/* Project Grid will go here */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="h-64 border border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
            Project Placeholder 1
          </div>
          <div className="h-64 border border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
            Project Placeholder 2
          </div>
          <div className="h-64 border border-dashed rounded-lg flex items-center justify-center text-muted-foreground">
            Project Placeholder 3
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}