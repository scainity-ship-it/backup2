
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggleButton } from "@/components/theme-toggle-button";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState } from "react";

export default function SetupPage() {
    const [schoolId, setSchoolId] = useState("");
    const [schoolName, setSchoolName] = useState("");
    const [adminName, setAdminName] = useState("");
    const [adminUsername, setAdminUsername] = useState("");
    const [adminEmail, setAdminEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await fetch('/api/setup-school', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ schoolId, schoolName, adminName, adminUsername, adminEmail }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error || 'An unknown error occurred.');
            }

            toast({
                title: "Setup Successful!",
                description: `Firestore structure for ${schoolName} (${schoolId}) has been created.`,
            });

            // Clear form
            setSchoolId("");
            setSchoolName("");
            setAdminName("");
            setAdminUsername("");
            setAdminEmail("");

        } catch (error: any) {
            toast({
                variant: "destructive",
                title: "Setup Failed",
                description: error.message,
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center p-4">
            <div className="absolute top-4 right-4">
                <ThemeToggleButton />
            </div>
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>Manual School Setup</CardTitle>
                    <CardDescription>
                        Use this form to manually initialize the Firestore database structure for a new school.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="school-id">School ID</Label>
                            <Input id="school-id" placeholder="e.g., springfield-high-01" value={schoolId} onChange={(e) => setSchoolId(e.target.value)} required />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="school-name">School Name</Label>
                            <Input id="school-name" placeholder="e.g., Springfield High School" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} required />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="admin-name">Admin Name</Label>
                            <Input id="admin-name" placeholder="e.g., John Doe" value={adminName} onChange={(e) => setAdminName(e.target.value)} required />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="admin-username">Admin Username</Label>
                            <Input id="admin-username" placeholder="e.g., johndoe" value={adminUsername} onChange={(e) => setAdminUsername(e.target.value)} required />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="admin-email">Admin Email</Label>
                            <Input id="admin-email" type="email" placeholder="e.g., admin@example.com" value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} required />
                        </div>
                        <Button type="submit" className="w-full" disabled={isLoading}>
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isLoading ? "Setting up..." : "Setup School"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}