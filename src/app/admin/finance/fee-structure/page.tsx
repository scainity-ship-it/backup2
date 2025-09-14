
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileSliders, Copy, Trash2, Pencil } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

const feeStructures = [
    { name: 'Grade 8 - Term 1', type: 'Tuition', amount: 1200, dueDate: '2024-08-01' },
    { name: 'Grade 9 - Term 1', type: 'Tuition', amount: 1400, dueDate: '2024-08-01' },
    { name: 'Transport - Route A', type: 'Transport', amount: 150, dueDate: 'Monthly' },
    { name: 'Lab Fee - Grade 10', type: 'Special Fee', amount: 75, dueDate: '2024-09-15' },
    { name: 'Sports Fee', type: 'Activity', amount: 50, dueDate: '2024-08-10' },
];

export default function FeeStructurePage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Fee Structure Manager</CardTitle>
                    <CardDescription>Define and manage all types of fees for your institution.</CardDescription>
                </div>
                <div className="flex gap-2">
                     <Button variant="outline">
                        <FileSliders className="mr-2 h-4 w-4" />
                        Manage Fee Types
                    </Button>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New Structure
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Structure Name</TableHead>
                            <TableHead>Fee Type</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Due Date/Cycle</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {feeStructures.map(structure => (
                            <TableRow key={structure.name}>
                                <TableCell className="font-medium">{structure.name}</TableCell>
                                <TableCell>
                                     <Badge variant="secondary">{structure.type}</Badge>
                                </TableCell>
                                <TableCell>${structure.amount.toFixed(2)}</TableCell>
                                <TableCell>{structure.dueDate}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon"><Copy className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}