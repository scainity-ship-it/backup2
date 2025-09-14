
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, PlusCircle, ListFilter, Mail, Phone } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const staff = [
    { id: 'T001', name: 'John Doe', role: 'Math Teacher', department: 'Academics', status: 'Active', avatar: 'https://placehold.co/40x40.png' },
    { id: 'T002', name: 'Jane Smith', role: 'Science Teacher', department: 'Academics', status: 'Active', avatar: 'https://placehold.co/40x40.png' },
    { id: 'A001', name: 'Peter Jones', role: 'Administrator', department: 'Admin', status: 'Active', avatar: 'https://placehold.co/40x40.png' },
    { id: 'L001', name: 'Mary Lee', role: 'Librarian', department: 'Library', status: 'On Leave', avatar: 'https://placehold.co/40x40.png' },
    { id: 'T003', name: 'David Chen', role: 'History Teacher', department: 'Academics', status: 'Active', avatar: 'https://placehold.co/40x40.png' },
];

export default function StaffProfilesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Staff Profiles</CardTitle>
                    <CardDescription>Manage and view all staff member profiles.</CardDescription>
                </div>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Staff
                </Button>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by name or ID..." className="pl-8" />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Department
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Department</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem>Academics</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Admin</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Library</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Staff Member</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {staff.map((member) => (
                            <TableRow key={member.id}>
                                <TableCell className="font-medium">
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={member.avatar} alt={member.name} data-ai-hint="staff avatar" />
                                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p>{member.name}</p>
                                            <p className="text-xs text-muted-foreground">{member.id}</p>
                                        </div>
                                    </div>
                                </TableCell>
                                <TableCell>{member.role}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{member.department}</Badge>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={member.status === 'Active' ? 'default' : 'destructive'}>
                                        {member.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View Profile</Button>
                                    <Button variant="ghost" size="icon"><Mail className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}