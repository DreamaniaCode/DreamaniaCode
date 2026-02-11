import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, MessageSquare, PlusCircle, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authOptions } from "@/lib/auth";

export default async function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    // In a real app, verify session here. 
    const session = await getServerSession(authOptions);
    if (!session) redirect("/api/auth/signin");

    return (
        <div className="flex h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                        Dreamania Admin
                    </h1>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    <Button asChild variant="ghost" className="w-full justify-start gap-2">
                        <Link href="/admin">
                            <LayoutDashboard className="h-4 w-4" />
                            Overview
                        </Link>
                    </Button>
                    <Button asChild variant="ghost" className="w-full justify-start gap-2">
                        <Link href="/admin/projects">
                            <PlusCircle className="h-4 w-4" />
                            Projects
                        </Link>
                    </Button>
                    <Button asChild variant="ghost" className="w-full justify-start gap-2">
                        <Link href="/admin/messages">
                            <MessageSquare className="h-4 w-4" />
                            Messages
                        </Link>
                    </Button>
                    <Button asChild variant="ghost" className="w-full justify-start gap-2">
                        <Link href="/admin/settings">
                            <Settings className="h-4 w-4" />
                            Settings
                        </Link>
                    </Button>
                </nav>

                <div className="p-4 border-t">
                    <Button variant="outline" className="w-full gap-2 text-destructive hover:text-destructive">
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
