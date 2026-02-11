"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getProjects() {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const projects = await prisma.project.findMany({
            orderBy: { createdAt: "desc" },
        });

        // Parse tags and galleryUrls back to arrays for the frontend
        return {
            success: true,
            data: projects.map((p: any) => {
                let tags = [];
                let galleryUrls = [];

                try {
                    tags = p.tags ? JSON.parse(p.tags) : [];
                } catch (e) {
                    // Fallback for legacy comma-separated data
                    tags = p.tags ? p.tags.split(',').filter(Boolean) : [];
                }

                try {
                    galleryUrls = p.galleryUrls ? JSON.parse(p.galleryUrls) : [];
                } catch (e) {
                    galleryUrls = p.galleryUrls ? p.galleryUrls.split(',').filter(Boolean) : [];
                }

                return {
                    ...p,
                    tags,
                    galleryUrls
                };
            })
        };
    } catch (error) {
        console.error("Fetch error:", error);
        return { success: false, error: "Failed to fetch projects" };
    }
}

export async function createProject(data: FormData) {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const title = data.get("title") as string;
        const description = data.get("description") as string;
        const description_fr = data.get("description_fr") as string;
        const description_ar = data.get("description_ar") as string;
        const price = parseFloat(data.get("price") as string) || 0;
        const link = data.get("link") as string;
        const image = data.get("image") as string;

        // Handle tags: assume comma-separated input from form, convert to JSON array
        const tagsInput = (data.get("tags") as string) || "";
        const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
        const tags = JSON.stringify(tagsArray);

        // Handle default user
        const user = await prisma.user.findFirst();
        if (!user) {
            return { success: false, error: "No user found to assign project to." };
        }

        await prisma.project.create({
            data: {
                title,
                description,
                description_fr,
                description_ar,
                price,
                link,
                image,
                tags,
                galleryUrls: "[]",
                userId: user.id,
            },
        });

        revalidatePath("/admin/projects");
        revalidatePath("/"); // Update landing page too
        return { success: true };
    } catch (error) {
        console.error("Create error:", error);
        return { success: false, error: "Failed to create project" };
    }
}

export async function deleteProject(id: string) {
    try {
        if (!prisma) throw new Error("Database connection failed");

        await prisma.project.delete({ where: { id } });
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        return { success: false, error: "Failed to delete project" };
    }
}

export async function getProject(id: string) {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const project = await prisma.project.findUnique({
            where: { id },
        });

        if (!project) return { success: false, error: "Project not found" };

        let tags = [];
        let galleryUrls = [];

        try {
            tags = project.tags ? JSON.parse(project.tags) : [];
        } catch (e) {
            tags = project.tags ? project.tags.split(',').filter(Boolean) : [];
        }

        try {
            galleryUrls = project.galleryUrls ? JSON.parse(project.galleryUrls) : [];
        } catch (e) {
            galleryUrls = project.galleryUrls ? project.galleryUrls.split(',').filter(Boolean) : [];
        }

        return {
            success: true,
            data: {
                ...project,
                tags,
                galleryUrls
            }
        };
    } catch (error) {
        return { success: false, error: "Failed to fetch project" };
    }
}

export async function updateProject(id: string, data: FormData) {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const title = data.get("title") as string;
        const description = data.get("description") as string;
        const description_fr = data.get("description_fr") as string;
        const description_ar = data.get("description_ar") as string;
        const price = parseFloat(data.get("price") as string) || 0;
        const link = data.get("link") as string;
        const image = data.get("image") as string;

        const tagsInput = (data.get("tags") as string) || "";
        const tagsArray = tagsInput.split(',').map(t => t.trim()).filter(Boolean);
        const tags = JSON.stringify(tagsArray);

        await prisma.project.update({
            where: { id },
            data: {
                title,
                description,
                description_fr,
                description_ar,
                price,
                link,
                image,
                tags,
            },
        });

        revalidatePath("/admin/projects");
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Update error:", error);
        return { success: false, error: "Failed to update project" };
    }
}
