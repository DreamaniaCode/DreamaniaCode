"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import { updateProfile } from "@/actions/settings"; // To be implemented if needed
import { toast } from "sonner";

export default function SettingsPage() {
    // In a real app, you'd fetch user data here.
    // For this portfolio, we'll just show a static form or a "Coming Soon" placeholder
    // since the auth is partially hardcoded.

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-lg font-medium">Settings</h3>
                <p className="text-sm text-muted-foreground">
                    Manage your account settings and preferences.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Profile</CardTitle>
                    <CardDescription>
                        Update your personal information.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={(e) => {
                        e.preventDefault();
                        toast.info("Profile updates are disabled in this demo.");
                    }}>
                        <div className="space-y-2">
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" defaultValue="Admin User" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" defaultValue="admin@dreamaniacode.com" disabled />
                        </div>
                        <Button type="submit">Save Changes</Button>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>System</CardTitle>
                    <CardDescription>
                        Application configuration.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                            <Label className="text-base">Maintenance Mode</Label>
                            <p className="text-sm text-muted-foreground">
                                Disable public access to the site.
                            </p>
                        </div>
                        <Button variant="outline" disabled>Disabled</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
