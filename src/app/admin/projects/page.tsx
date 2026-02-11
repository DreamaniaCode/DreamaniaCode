import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getProjects, createProject, deleteProject } from "@/actions/projects";
import { Plus, Trash, Globe, Edit } from "lucide-react";

export default async function AdminProjectsPage() {
    const { success, data: projects } = await getProjects().catch(() => ({ success: false, data: [] }));

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
                    <p className="text-muted-foreground">Manage your portfolio items.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* Create Form */}
                <Card className="md:col-span-1 h-fit">
                    <CardHeader>
                        <CardTitle>Add New Project</CardTitle>
                        <CardDescription>Create a new portfolio entry.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form action={createProject} className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input id="title" name="title" placeholder="Project Name" required />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="price">Price ($)</Label>
                                <Input id="price" name="price" type="number" step="0.01" placeholder="0.00" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="link">Project Link</Label>
                                <Input id="link" name="link" placeholder="https://..." required />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="image">Image URL</Label>
                                <Input id="image" name="image" placeholder="/projects/..." />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="tags">Tags (comma separated)</Label>
                                <Input id="tags" name="tags" placeholder="Next.js, React, TypeScript" />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Description (EN)</Label>
                                <Textarea id="description" name="description" placeholder="Project description..." required />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description_fr">Description (FR)</Label>
                                <Textarea id="description_fr" name="description_fr" placeholder="Description en français..." />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description_ar">Description (AR)</Label>
                                <Textarea id="description_ar" name="description_ar" placeholder="الوصف بالعربية..." className="text-right" dir="rtl" />
                            </div>

                            <Button type="submit" className="w-full gap-2">
                                <Plus className="h-4 w-4" />
                                Create Project
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {/* Projects List */}
                <div className="md:col-span-2 space-y-4">
                    {projects && projects.length > 0 ? (
                        projects.map((project: any) => (
                            <Card key={project.id} className="overflow-hidden">
                                <CardContent className="p-0 flex items-center">
                                    <div className="h-32 w-48 bg-muted relative shrink-0">
                                        {/* Placeholder for real image or using next/image if configured */}
                                        {project.image ? (
                                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center text-muted-foreground">No img</div>
                                        )}
                                    </div>
                                    <div className="p-6 flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="font-bold text-lg">{project.title}</h3>
                                                <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={project.link} target="_blank">
                                                        <Globe className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                                <Button variant="ghost" size="icon" asChild>
                                                    <a href={`/admin/projects/${project.id}/edit`}>
                                                        <Edit className="h-4 w-4" />
                                                    </a>
                                                </Button>
                                                {/* Delete Form */}
                                                <form action={deleteProject.bind(null, project.id)}>
                                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                                        <Trash className="h-4 w-4" />
                                                    </Button>
                                                </form>
                                            </div>
                                        </div>
                                        <div className="flex gap-2 mt-2">
                                            {project.tags.map((tag: string) => (
                                                <span key={tag} className="text-xs bg-muted px-2 py-1 rounded-full">{tag}</span>
                                            ))}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <div className="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
                            <p className="text-muted-foreground">No projects found. Add one on the left!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
