
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload } from "lucide-react";

export default function GeneralSettingsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Manage your institution's basic information and branding.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="school-name">Institution Name</Label>
                        <Input id="school-name" defaultValue="Springfield High School" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="school-tagline">Tagline</Label>
                        <Input id="school-tagline" placeholder="e.g., Excellence in Education" />
                    </div>
                     <div className="grid md:grid-cols-2 gap-4">
                         <div className="space-y-1">
                            <Label htmlFor="language">Default Language</Label>
                            <Select defaultValue="en-us">
                                <SelectTrigger id="language">
                                    <SelectValue placeholder="Select language" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en-us">English (United States)</SelectItem>
                                    <SelectItem value="en-gb">English (United Kingdom)</SelectItem>
                                    <SelectItem value="es-es">Spanish</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="timezone">Timezone</Label>
                             <Select defaultValue="gmt-5">
                                <SelectTrigger id="timezone">
                                    <SelectValue placeholder="Select timezone" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="gmt-5">(GMT-05:00) Eastern Time</SelectItem>
                                    <SelectItem value="gmt-8">(GMT-08:00) Pacific Time</SelectItem>
                                    <SelectItem value="gmt">(GMT) Greenwich Mean Time</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label>Branding</Label>
                        <div className="flex items-center gap-4">
                            <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center">
                                <Upload className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">School Logo</p>
                                <p className="text-xs text-muted-foreground">PNG, JPG, SVG up to 2MB.</p>
                                <Button variant="outline" size="sm">Upload</Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button>Save Changes</Button>
                </CardFooter>
            </Card>
        </div>
    );
}