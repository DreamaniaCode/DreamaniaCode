"use server";

import { prisma } from "@/lib/prisma"; // Assuming prisma client is exported from here or I need to create it
import { Project as PrismaProject } from "@prisma/client";

// Define a type that matches what the frontend expects, mainly handling the JSON fields
export interface Project extends Omit<PrismaProject, 'tags' | 'galleryUrls'> {
    tags: string[];
    galleryUrls: string[];
}

export async function getProjects(): Promise<Project[]> {
    try {
        const prismaProjects = await prisma.project.findMany({
            orderBy: {
                createdAt: 'desc',
            },
        });

        return prismaProjects.map((p) => ({
            ...p,
            tags: JSON.parse(p.tags) as string[],
            galleryUrls: JSON.parse(p.galleryUrls) as string[],
        }));
    } catch (error) {
        console.error("Failed to fetch projects:", error);
        return [];
    }
}
