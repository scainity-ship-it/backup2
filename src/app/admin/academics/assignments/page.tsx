
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter, PlusCircle, FileCheck2, Clock } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const assignments = [
    { id: 'ASG001', title: 'Algebra Homework', class: 'Grade 8A', subject: 'Math', dueDate: '2024-08-05', status: 'Graded', submissions: 25, total: 25 },
    { id: 'ASG002', title: 'World War II Essay', class: 'Grade 10B', subject: 'History', dueDate: '2024-08-10', status: 'Pending', submissions: 15, total: 28 },
    { id: 'ASG003', title: 'Photosynthesis Diagram', class: 'Grade 9A', subject: 'Science', dueDate: '2024-08-02', status: 'Grading', submissions: 22, total: 22 },
    { id: 'ASG004', title: 'Poetry Analysis', class: 'Grade 11A', subject: 'English', dueDate: '2024-08-15', status: 'Pending', submissions: 0, total: 30 },
];

export default function AssignmentsPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Assignments</CardTitle>
                        <FileCheck2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">58</div>
                        <p className="text-xs text-muted-foreground">in this academic year</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Grading</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4</div>
                        <p className="text-xs text-muted-foreground">37 submissions to grade</p>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Assignments & Submissions</CardTitle>
                    <CardDescription>Track and manage all student assignments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="all">
                        <div className="flex justify-between items-center mb-4">
                            <TabsList>
                                <TabsTrigger value="all">All</TabsTrigger>
                                <TabsTrigger value="pending">Pending</TabsTrigger>
                                <TabsTrigger value="grading">Grading</TabsTrigger>
                                <TabsTrigger value="graded">Graded</TabsTrigger>
                            </TabsList>
                            <div className="flex items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                    <Input placeholder="Search assignments..." className="pl-8" />
                                </div>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="outline">
                                            <ListFilter className="mr-2 h-4 w-4" />
                                            Filter
                                        </Button>
                                    </DropdownMenuTrigger>
                                     <DropdownMenuContent align="end">
                                        <DropdownMenuLabel>Filter by Subject</DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuCheckboxItem>Math</DropdownMenuCheckboxItem>
                                        <DropdownMenuCheckboxItem>History</DropdownMenuCheckboxItem>
                                        <DropdownMenuCheckboxItem>Science</DropdownMenuCheckboxItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                                <Button>
                                    <PlusCircle className="mr-2 h-4 w-4" />
                                    New Assignment
                                </Button>
                            </div>
                        </div>
                        <TabsContent value="all">
                            <AssignmentsTable assignments={assignments} />
                        </TabsContent>
                        <TabsContent value="pending">
                            <AssignmentsTable assignments={assignments.filter(a => a.status === 'Pending')} />
                        </TabsContent>
                         <TabsContent value="grading">
                            <AssignmentsTable assignments={assignments.filter(a => a.status === 'Grading')} />
                        </TabsContent>
                         <TabsContent value="graded">
                            <AssignmentsTable assignments={assignments.filter(a => a.status === 'Graded')} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}

function AssignmentsTable({ assignments }: { assignments: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Assignment ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Subject</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Submissions</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                        <TableCell className="font-medium">{assignment.id}</TableCell>
                        <TableCell>{assignment.title}</TableCell>
                        <TableCell>{assignment.class}</TableCell>
                        <TableCell>{assignment.subject}</TableCell>
                        <TableCell>{assignment.dueDate}</TableCell>
                        <TableCell>
                            <div className="flex flex-col gap-1">
                                <span>{assignment.submissions}/{assignment.total}</span>
                                <Progress value={(assignment.submissions / assignment.total) * 100} className="h-2" />
                            </div>
                        </TableCell>
                        <TableCell>
                            <Badge variant={
                                assignment.status === 'Graded' ? 'default' : 
                                assignment.status === 'Pending' ? 'destructive' : 
                                'secondary'
                            }>
                                {assignment.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="sm">View</Button>
                           <Button variant="ghost" size="sm">Grade</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}