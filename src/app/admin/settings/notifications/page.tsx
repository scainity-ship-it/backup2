
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function NotificationSettingsPage() {
    return (
        <Card className="max-w-2xl">
            <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Manage how you receive notifications from the system.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="space-y-2">
                    <h3 className="font-semibold">Email Notifications</h3>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                            <Label htmlFor="email-announcements">Announcements</Label>
                            <p className="text-xs text-muted-foreground">Receive major school-wide announcements.</p>
                        </div>
                        <Switch id="email-announcements" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                            <Label htmlFor="email-security">Security Alerts</Label>
                            <p className="text-xs text-muted-foreground">Get notified about critical security events.</p>
                        </div>
                        <Switch id="email-security" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                            <Label htmlFor="email-summary">Daily Summary</Label>
                            <p className="text-xs text-muted-foreground">A daily digest of activities and alerts.</p>
                        </div>
                        <Switch id="email-summary" />
                    </div>
                </div>
                 <div className="space-y-2">
                    <h3 className="font-semibold">Push Notifications</h3>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                            <Label htmlFor="push-mentions">Direct Mentions</Label>
                            <p className="text-xs text-muted-foreground">When someone mentions you in a comment.</p>
                        </div>
                        <Switch id="push-mentions" defaultChecked />
                    </div>
                     <div className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                            <Label htmlFor="push-incidents">High-Priority Incidents</Label>
                            <p className="text-xs text-muted-foreground">Immediate alerts for urgent incidents.</p>
                        </div>
                        <Switch id="push-incidents" defaultChecked />
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                <Button>Save Preferences</Button>
            </CardFooter>
        </Card>
    );
}