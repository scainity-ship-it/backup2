
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Book, Link, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

const subjects = [
    { name: 'Mathematics', code: 'MATH101', type: 'Core', classes: ['Grade 8', 'Grade 9', 'Grade 10'] },
    { name: 'Physics', code: 'PHY101', type: 'Core', classes: ['Grade 10', 'Grade 11'] },
    { name: 'History', code: 'HIST101', type: 'Core', classes: ['Grade 9'] },
    { name: 'Visual Arts', code: 'ART101', type: 'Elective', classes: ['Grade 9', 'Grade 10'] },
    { name: 'Computer Science', code: 'CS101', type: 'Elective', classes: ['Grade 11', 'Grade 12'] },
];

export default function SubjectsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Subject Management</CardTitle>
                        <CardDescription>Define subjects and map them to the curriculum and classes.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline">
                           <Link className="mr-2 h-4 w-4" />
                            Map to Curriculum
                        </Button>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Subject
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Subject Name</TableHead>
                                <TableHead>Code</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Assigned Classes</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {subjects.map(subject => (
                                <TableRow key={subject.code}>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <Book className="h-5 w-5 text-primary"/>
                                        {subject.name}
                                    </TableCell>
                                    <TableCell>{subject.code}</TableCell>
                                    <TableCell>
                                         <Badge variant={subject.type === 'Core' ? 'default' : 'secondary'}>{subject.type}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {subject.classes.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">Edit</Button>
                                         <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
                                             <Trash2 className="h-4 w-4" />
                                        </Button>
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