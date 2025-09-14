
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Search, PlusCircle, FileText, User, HeartPulse, Shield, Droplets } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function StudentHealthRecordsPage() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Find Student Record</CardTitle>
                         <CardDescription>Search for a student to view or update their health record.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by name or student ID..." className="pl-8" />
                        </div>
                        <Button className="w-full">Search Student</Button>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-start">
                            <div>
                                <CardTitle className="flex items-center gap-2"><HeartPulse/> Health Record</CardTitle>
                                <CardDescription>Displaying record for Alice Johnson (S001)</CardDescription>
                            </div>
                            <Button variant="outline">
                                <PlusCircle className="mr-2 h-4 w-4" />
                                Add New Entry
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                             <Card className="bg-muted/50">
                                <CardHeader>
                                    <CardTitle className="text-base flex items-center gap-2"><User /> Basic Information</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm space-y-2">
                                    <p><strong>DOB:</strong> 2012-05-10</p>
                                    <p><strong>Blood Group:</strong> B+</p>
                                    <p><strong>Height:</strong> 155 cm</p>
                                    <p><strong>Weight:</strong> 45 kg</p>
                                </CardContent>
                            </Card>
                             <Card className="bg-muted/50">
                                <CardHeader>
                                     <CardTitle className="text-base flex items-center gap-2"><Shield/> Allergies & Conditions</CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm space-y-2">
                                     <p><strong>Allergies:</strong> Penicillin, Peanuts</p>
                                    <p><strong>Conditions:</strong> Mild Asthma</p>
                                </CardContent>
                            </Card>
                        </div>

                         <div>
                            <h4 className="font-semibold mb-2 text-base">Medical History & Notes</h4>
                            <div className="space-y-4">
                                <div className="p-3 border rounded-md text-sm">
                                    <p className="font-semibold">2024-05-20: Annual Check-up</p>
                                    <p className="text-muted-foreground">Dr. Smith - All vitals normal. Asthma under control. Prescribed new inhaler.</p>
                                </div>
                                <div className="p-3 border rounded-md text-sm">
                                    <p className="font-semibold">2024-03-15: Minor Injury</p>
                                    <p className="text-muted-foreground">Nurse Davis - Scraped knee during sports. Cleaned and bandaged.</p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-2 text-base">Emergency Contact</h4>
                             <div className="p-3 border rounded-md text-sm">
                                <p><strong>Name:</strong> Sarah Johnson</p>
                                <p><strong>Relation:</strong> Mother</p>
                                <p><strong>Contact:</strong> +1-234-567-8901</p>
                            </div>
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}