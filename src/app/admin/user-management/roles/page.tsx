
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { PlusCircle, ShieldCheck, Edit } from "lucide-react";

const roles = [
    { name: "Admin", description: "Full access to all system features.", users: 5 },
    { name: "Staff", description: "Access to academic, attendance, and communication modules.", users: 45 },
    { name: "Student", description: "Access to personal dashboard, assignments, and timetable.", users: 1250 },
    { name: "Parent", description: "Access to child's progress, attendance, and fee payments.", users: 980 },
    { name: "Librarian", description: "Full access to library module.", users: 2 },
];

const permissions = [
    { feature: "User Management", admin: true, staff: false, student: false, parent: false, librarian: false },
    { feature: "Academics", admin: true, staff: true, student: false, parent: false, librarian: false },
    { feature: "Finance", admin: true, staff: false, student: false, parent: true, librarian: false },
    { feature: "Communication", admin: true, staff: true, student: true, parent: true, librarian: true },
    { feature: "Library", admin: true, staff: false, student: true, parent: false, librarian: true },
    { feature: "Transport", admin: true, staff: false, student: false, parent: true, librarian: false },
    { feature: "Health & Safety", admin: true, staff: true, student: false, parent: true, librarian: false },
    { feature: "Reports", admin: true, staff: false, student: false, parent: false, librarian: false },
    { feature: "Security", admin: true, staff: false, student: false, parent: false, librarian: false },
];

export default function RolesAndPermissionsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Role Management</CardTitle>
                        <CardDescription>Define roles and the number of users assigned to each.</CardDescription>
                    </div>
                     <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Role
                    </Button>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {roles.map(role => (
                            <Card key={role.name} className="flex flex-col">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <ShieldCheck className="h-5 w-5 text-primary" />
                                        {role.name}
                                    </CardTitle>
                                    <CardDescription>{role.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <div className="text-2xl font-bold">{role.users}</div>
                                    <p className="text-xs text-muted-foreground">users assigned</p>
                                </CardContent>
                                <div className="p-4 pt-0">
                                    <Button variant="outline" size="sm" className="w-full">
                                        <Edit className="mr-2 h-4 w-4" /> Manage Role
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle>Permission Matrix</CardTitle>
                    <CardDescription>Manage fine-grained permissions for each role across different modules.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[200px]">Feature/Module</TableHead>
                                    {roles.map(role => (
                                        <TableHead key={role.name} className="text-center">{role.name}</TableHead>
                                    ))}
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {permissions.map(permission => (
                                    <TableRow key={permission.feature}>
                                        <TableCell className="font-medium">{permission.feature}</TableCell>
                                        <TableCell className="text-center"><Switch checked={permission.admin} /></TableCell>
                                        <TableCell className="text-center"><Switch checked={permission.staff} /></TableCell>
                                        <TableCell className="text-center"><Switch checked={permission.student} /></TableCell>
                                        <TableCell className="text-center"><Switch checked={permission.parent} /></TableCell>
                                        <TableCell className="text-center"><Switch checked={permission.librarian} /></TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}