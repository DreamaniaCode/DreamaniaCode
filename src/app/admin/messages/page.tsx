import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { getMessages } from "@/actions/messages";
import { formatDistanceToNow } from "date-fns"; // Assuming date-fns is installed, or use raw JS
import { Mail, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Fallback date formatter if date-fns missing
const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString();
};

export default async function AdminMessagesPage() {
    const { success, data: messages } = await getMessages().catch(() => ({ success: false, data: [] }));

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Messages</h2>
                <p className="text-muted-foreground">Inquiries from your contact forms.</p>
            </div>

            <div className="space-y-4">
                {messages && messages.length > 0 ? (
                    messages.map((msg: any) => (
                        <Card key={msg.id} className={msg.status === 'UNREAD' ? 'border-primary/50' : ''}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                                <div className="space-y-1">
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        {msg.subject || "No Subject"}
                                        {msg.status === 'UNREAD' && <Badge>New</Badge>}
                                    </CardTitle>
                                    <CardDescription className="flex items-center gap-2">
                                        <Mail className="h-3 w-3" />
                                        {msg.name} ({msg.email})
                                    </CardDescription>
                                </div>
                                <div className="text-sm text-muted-foreground flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {formatDate(msg.createdAt)}
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="p-4 bg-muted/20 rounded-md text-sm whitespace-pre-wrap">
                                    {msg.content}
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <div className="text-center p-12 bg-muted/20 rounded-xl border border-dashed">
                        <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4 opacity-20" />
                        <h3 className="text-lg font-semibold">No messages yet</h3>
                        <p className="text-muted-foreground">Submissions from your contact form will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
