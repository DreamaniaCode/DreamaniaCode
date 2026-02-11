"use server";

import { prisma } from "@/lib/prisma";

export async function submitMessage(prevState: any, formData: FormData) {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const name = formData.get("name") as string;
        const email = formData.get("email") as string;
        const message = formData.get("message") as string;

        if (!name || !email || !message) {
            return { success: false, message: "Missing required fields" };
        }

        await prisma.message.create({
            data: {
                name,
                email,
                content: message,
                subject: "Contact Form Submission",
            },
        });

        return { success: true, message: "Message sent successfully!" };
    } catch (error) {
        console.error("Submission error:", error);
        return { success: false, message: "Failed to send message." };
    }
}

export async function getMessages() {
    try {
        if (!prisma) throw new Error("Database connection failed");

        const messages = await prisma.message.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return { success: true, data: messages };
    } catch (error) {
        return { success: false, error: "Failed to fetch messages" };
    }
}
