"use client";

import { updateProject } from "@/actions/projects";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export function EditProjectForm({ project }: { project: any }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Helper to join tags for display
    const initialTags = Array.isArray(project.tags) ? project.tags.join(", ") : project.tags;

    async function handleSubmit(formData: FormData) {
        setLoading(true);
        const res = await updateProject(project.id, formData);
        setLoading(false);

        if (res.success) {
            toast.success("Project updated successfully!");
            router.push("/admin/projects");
            router.refresh();
        } else {
            toast.error(res.error || "Failed to update project");
        }
    }

    return (
        <form action={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" defaultValue={project.title} required />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description (English)</Label>
                <Textarea id="description" name="description" defaultValue={project.description} required />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="description_fr">Description (French)</Label>
                    <Textarea id="description_fr" name="description_fr" defaultValue={project.description_fr} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description_ar">Description (Arabic)</Label>
                    <Textarea id="description_ar" name="description_ar" defaultValue={project.description_ar} className="text-right" />
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="image">Image URL</Label>
                <Input id="image" name="image" defaultValue={project.image} />
            </div>

            <div className="space-y-2">
                <Label htmlFor="link">Project Link</Label>
                <Input id="link" name="link" defaultValue={project.link} required />
            </div>

            <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <Input id="tags" name="tags" defaultValue={initialTags} placeholder="React, Next.js" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="price">Price (Optional)</Label>
                <Input id="price" name="price" type="number" step="0.01" defaultValue={project.price} />
            </div>

            <div className="pt-4 flex gap-4">
                <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                <Button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "Update Project"}
                </Button>
            </div>
        </form>
    );
}
