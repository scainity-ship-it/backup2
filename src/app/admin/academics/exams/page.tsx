
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter, PlusCircle, CheckSquare, Pencil, FileQuestion, Percent } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const exams = [
    { id: 'EXM001', title: 'Mid-Term Exam', class: 'Grade 8', type: 'Term Exam', date: '2024-07-15', status: 'Completed', avgScore: '82%' },
    { id: 'EXM002', title: 'Math Quiz 2', class: 'Grade 9', type: 'Quiz', date: '2024-07-20', status: 'Completed', avgScore: '75%' },
    { id: 'EXM003', title: 'Final Science Exam', class: 'Grade 10', type: 'Final Exam', date: '2024-08-10', status: 'Upcoming', avgScore: 'N/A' },
    { id: 'EXM004', title: 'History Pop Quiz', class: 'Grade 10', type: 'Quiz', date: '2024-07-28', status: 'Ongoing', avgScore: 'N/A' },
];

export default function ExamsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Exam & Quiz Oversight</CardTitle>
                        <CardDescription>Manage all exams, from creation to result analysis.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <Button variant="outline">
                            <FileQuestion className="mr-2 h-4 w-4" />
                            Question Bank
                        </Button>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Create New Exam
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search exams..." className="pl-8" />
                            </div>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline">
                                        <ListFilter className="mr-2 h-4 w-4" />
                                        Filter by Type
                                    </Button>
                                </DropdownMenuTrigger>
                                 <DropdownMenuContent align="end">
                                    <DropdownMenuCheckboxItem checked>Term Exam</DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>Final Exam</DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>Quiz</DropdownMenuCheckboxItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Exam ID</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Class</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead><div className="flex items-center gap-1"><Percent className="h-4 w-4" /> Avg. Score</div></TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {exams.map((exam) => (
                                <TableRow key={exam.id}>
                                    <TableCell className="font-medium">{exam.id}</TableCell>
                                    <TableCell>{exam.title}</TableCell>
                                    <TableCell>{exam.class}</TableCell>
                                    <TableCell>{exam.type}</TableCell>
                                    <TableCell>{exam.date}</TableCell>
                                    <TableCell>{exam.avgScore}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            exam.status === 'Completed' ? 'default' : 
                                            exam.status === 'Upcoming' ? 'secondary' : 
                                            'outline'
                                        } className={exam.status === 'Ongoing' ? 'bg-orange-500/20 text-orange-600' : ''}>
                                            {exam.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                       <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                                       <Button variant="ghost" size="icon"><CheckSquare className="h-4 w-4" /></Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}