
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { FileText, Database, UserCog, ShieldCheck } from "lucide-react";

export default function GdprFerpaCompliancePage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><ShieldCheck/> Data Privacy & Compliance</CardTitle>
                    <CardDescription>Manage GDPR and FERPA compliance settings for your institution.</CardDescription>
                </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Data Processing & Consent</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                            <Label htmlFor="consent-banner">Show Cookie Consent Banner</Label>
                            <Switch id="consent-banner" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between p-3 border rounded-lg">
                            <Label htmlFor="data-retention">Enforce Data Retention Policy</Label>
                            <Switch id="data-retention" defaultChecked />
                        </div>
                        <p className="text-sm text-muted-foreground">Student data will be automatically anonymized after 7 years of inactivity.</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">User Data Rights</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                            <Label htmlFor="data-access">Enable User Data Export</Label>
                            <Switch id="data-access" defaultChecked />
                        </div>
                         <div className="flex items-center justify-between p-3 border rounded-lg">
                            <Label htmlFor="account-deletion">Allow Self-Service Account Deletion</Label>
                            <Switch id="account-deletion" />
                        </div>
                        <p className="text-sm text-muted-foreground">Allows parents and adult students to request their data or account deletion.</p>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Documentation & Reports</CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                        <FileText className="h-6 w-6"/>
                        <span>Data Processing Agreement</span>
                    </Button>
                    <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                         <Database className="h-6 w-6"/>
                        <span>Data Breach Report</span>
                    </Button>
                     <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
                         <UserCog className="h-6 w-6"/>
                        <span>Access Request Log</span>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}