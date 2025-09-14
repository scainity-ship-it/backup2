
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Award, Percent, User, Trash2, DollarSign } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const scholarships = [
    { id: 'SCH001', name: 'Merit Scholarship', type: 'Academic', value: '50% Tuition', status: 'Active', assigned: 15, capacity: 20 },
    { id: 'SCH002', name: 'Sports Grant', type: 'Athletic', value: '$500 Flat', status: 'Active', assigned: 8, capacity: 10 },
    { id: 'SCH003', name: 'Financial Aid', type: 'Need-Based', value: '75% Tuition', status: 'Active', assigned: 30, capacity: 30 },
    { id: 'SCH004', name: 'Art Scholarship', type: 'Talent', value: '$250 Flat', status: 'Inactive', assigned: 0, capacity: 5 },
];

export default function ScholarshipsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Scholarship & Grant Management</CardTitle>
                    <CardDescription>Create, manage, and assign scholarships and grants.</CardDescription>
                </div>
                 <div className="flex gap-2">
                     <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New Scholarship
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Scholarship Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Assigned / Capacity</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {scholarships.map((scholarship) => (
                            <TableRow key={scholarship.id}>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <Award className="h-4 w-4 text-primary" />
                                    {scholarship.name}
                                </TableCell>
                                <TableCell>{scholarship.type}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1">
                                        {scholarship.value.includes('%') ? <Percent className="h-4 w-4" /> : <DollarSign className="h-4 w-4" />}
                                        {scholarship.value}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4 text-muted-foreground" />
                                        <span>{scholarship.assigned}/{scholarship.capacity}</span>
                                        <Progress value={(scholarship.assigned / scholarship.capacity) * 100} className="w-24 h-2" />
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={scholarship.status === 'Active' ? 'default' : 'secondary'}>
                                        {scholarship.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                   <Button variant="ghost" size="sm">Assign</Button>
                                   <Button variant="ghost" size="sm">Edit</Button>
                                   <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}