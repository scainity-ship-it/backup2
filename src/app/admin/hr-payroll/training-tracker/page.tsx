
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, ListFilter, User, BookUp, Calendar, CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const trainingPrograms = [
    { id: 'TRN001', title: 'Classroom Management Techniques', staff: 'John Doe', status: 'Completed', progress: 100, date: '2024-06-15' },
    { id: 'TRN002', title: 'Advanced STEM Pedagogy', staff: 'Jane Smith', status: 'In Progress', progress: 75, date: '2024-08-30' },
    { id: 'TRN003', title: 'Digital Literacy for Educators', staff: 'David Chen', status: 'Not Started', progress: 0, date: '2024-09-01' },
    { id: 'TRN004', title: 'First Aid & CPR', staff: 'All Staff', status: 'Completed', progress: 100, date: '2024-05-20' },
];

export default function TrainingTrackerPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Staff Training & Development</CardTitle>
                    <CardDescription>Assign, track, and manage staff training programs.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Training Program
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                 <div className="flex justify-end items-center mb-4">
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Status
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuCheckboxItem>Completed</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>In Progress</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Not Started</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Program Title</TableHead>
                            <TableHead>Assigned To</TableHead>
                            <TableHead>Due/Completion Date</TableHead>
                            <TableHead>Progress</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {trainingPrograms.map((program) => (
                            <TableRow key={program.id}>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <BookUp className="h-4 w-4 text-muted-foreground" />
                                    {program.title}
                                </TableCell>
                                <TableCell>
                                    <User className="h-4 w-4 text-muted-foreground inline-block mr-1" />
                                    {program.staff}
                                </TableCell>
                                <TableCell>
                                    <Calendar className="h-4 w-4 text-muted-foreground inline-block mr-1" />
                                    {program.date}
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={program.progress} className="w-32 h-2"/>
                                        <span>{program.progress}%</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={program.status === 'Completed' ? 'default' : program.status === 'In Progress' ? 'secondary' : 'outline'}>
                                        {program.status === 'Completed' && <CheckCircle2 className="mr-1 h-3 w-3" />}
                                        {program.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}