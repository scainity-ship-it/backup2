
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Printer, Download, Users, QrCode } from "lucide-react";
import Image from 'next/image';

const sampleUsers = [
    { id: "S001", name: "Alice Johnson", role: "Student", avatar: "https://placehold.co/100x100.png" },
    { id: "T001", name: "Bob Williams", role: "Staff", avatar: "https://placehold.co/100x100.png" },
    { id: "A001", name: "Charlie Brown", role: "Admin", avatar: "https://placehold.co/100x100.png" },
    { id: "S002", name: "David Miller", role: "Student", avatar: "https://placehold.co/100x100.png" },
];

export default function DigitalIdPage() {
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

    const toggleUserSelection = (id: string) => {
        setSelectedUsers(prev => prev.includes(id) ? prev.filter(u => u !== id) : [...prev, id]);
    };

    return (
        <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Generate Digital ID Cards</CardTitle>
                        <CardDescription>Select users and generate their QR-enabled ID cards.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search users..." className="pl-8" />
                        </div>
                         <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Filter by role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Roles</SelectItem>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="staff">Staff</SelectItem>
                                <SelectItem value="admin">Admin</SelectItem>
                            </SelectContent>
                        </Select>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-2">
                        <Button className="w-full">
                            <QrCode className="mr-2 h-4 w-4" /> Generate IDs for Selected ({selectedUsers.length})
                        </Button>
                         <Button className="w-full" variant="secondary">
                            <Users className="mr-2 h-4 w-4" /> Generate for All
                        </Button>
                    </CardFooter>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Bulk Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                         <Button variant="outline">
                            <Printer className="mr-2 h-4 w-4" /> Print Selected
                        </Button>
                        <Button variant="outline">
                            <Download className="mr-2 h-4 w-4" /> Download Selected as PDF
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-2">
                <Card>
                     <CardHeader>
                        <CardTitle>ID Card Preview</CardTitle>
                        <CardDescription>Generated ID cards will appear here.</CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                       {sampleUsers.map(user => (
                           <IdCard key={user.id} user={user} />
                       ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function IdCard({ user }: { user: { id: string; name: string; role: string; avatar: string; } }) {
    return (
        <Card className="overflow-hidden shadow-lg hover:shadow-primary/20 transition-shadow">
            <div className="bg-primary/20 p-4 text-center">
                <div className="flex justify-center">
                    <Image src={user.avatar} alt={user.name} width={80} height={80} className="rounded-full border-4 border-background" data-ai-hint="user photo" />
                </div>
            </div>
            <CardContent className="p-4 text-center">
                <p className="font-bold text-lg">{user.name}</p>
                <p className="text-sm text-muted-foreground">{user.role}</p>
                <p className="text-xs font-mono bg-muted rounded px-2 py-1 inline-block mt-2">{user.id}</p>
                <div className="flex justify-center mt-4">
                     <Image src="https://placehold.co/100x100.png" alt="QR Code" width={80} height={80} data-ai-hint="qr code" />
                </div>
            </CardContent>
        </Card>
    )
}