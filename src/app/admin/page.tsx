import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getProjects } from "@/actions/projects";
import { getMessages } from "@/actions/messages";
import { Code, MessageSquare, Users, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
    // Fetch data (server-side)
    // Note: These might fail if DB isn't ready, so we wrap in try-catch or handle separately
    const projectsRes = await getProjects().catch(() => ({ success: false, data: [] }));
    const messagesRes = await getMessages().catch(() => ({ success: false, data: [] }));

    const projects = projectsRes.success ? projectsRes.data : [];
    const messages = messagesRes.success ? messagesRes.data : [];

    const stats = [
        {
            title: "Total Projects",
            value: projects.length,
            icon: Code,
            desc: "Active portfolio items",
            color: "text-blue-500"
        },
        {
            title: "New Messages",
            value: messages.length,
            icon: MessageSquare,
            desc: "Unread inquiries",
            color: "text-green-500"
        },
        {
            title: "Total Views",
            value: "1.2k",
            icon: Users,
            desc: "+12% from last month",
            color: "text-purple-500"
        },
        {
            title: "Conversion Rate",
            value: "3.4%",
            icon: TrendingUp,
            desc: "Lead generation",
            color: "text-orange-500"
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-muted-foreground">
                    Overview of your agency's performance and content.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, i) => (
                    <Card key={i}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.title}
                            </CardTitle>
                            <stat.icon className={`h-4 w-4 ${stat.color}`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground">
                                {stat.desc}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Projects</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {projects.length > 0 ? (
                            <div className="space-y-4">
                                {/* List would go here */}
                                <p>Project list rendered...</p>
                            </div>
                        ) : (
                            <p className="text-muted-foreground">No projects found (Database might be offline).</p>
                        )}
                    </CardContent>
                </Card>
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Recent Messages</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {messages.length > 0 ? (
                            <div className="space-y-4">
                                {/* List would go here */}
                                <p>Message list rendered...</p>
                            </div>
                        ) : (
                            <p className="text-muted-foreground">No messages found.</p>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
