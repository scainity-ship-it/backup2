
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Search, ShieldAlert, FileSearch } from "lucide-react";
import { Button } from "@/components/ui/button";

const reports = [
    { id: 'SUB001', student: 'Alice Johnson', assignment: 'World War II Essay', similarity: 85, status: 'High Risk' },
    { id: 'SUB002', student: 'Bob Williams', assignment: 'Shakespeare Sonnet Analysis', similarity: 25, status: 'Medium Risk' },
    { id: 'SUB003', student: 'Charlie Brown', assignment: 'Lab Report: Titration', similarity: 5, status: 'Low Risk' },
    { id: 'SUB004', student: 'David Miller', assignment: 'Book Review: The Great Gatsby', similarity: 15, status: 'Low Risk' },
    { id: 'SUB005', student: 'Eve Davis', assignment: 'History of Ancient Rome', similarity: 60, status: 'High Risk' },
];

export default function PlagiarismPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Plagiarism & Cheating Reports</CardTitle>
                    <CardDescription>AI-powered similarity checks on student submissions.</CardDescription>
                </div>
                 <Button variant="outline">
                    <FileSearch className="mr-2 h-4 w-4" />
                    Check Document
                </Button>
            </CardHeader>
            <CardContent>
                 <div className="flex justify-between items-center mb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by student or assignment..." className="pl-8" />
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Submission ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Assignment</TableHead>
                            <TableHead>Similarity Score</TableHead>
                            <TableHead>Risk Level</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {reports.map((report) => (
                            <TableRow key={report.id} className={report.status === 'High Risk' ? 'bg-red-500/10' : report.status === 'Medium Risk' ? 'bg-yellow-500/10' : ''}>
                                <TableCell className="font-medium">{report.id}</TableCell>
                                <TableCell>{report.student}</TableCell>
                                <TableCell>{report.assignment}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <Progress value={report.similarity} className={`h-2 ${report.similarity > 70 ? 'bg-red-500' : report.similarity > 20 ? 'bg-yellow-500' : 'bg-green-500'}`} />
                                        <span>{report.similarity}%</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        <ShieldAlert className={`h-4 w-4 ${report.status === 'High Risk' ? 'text-red-500' : report.status === 'Medium Risk' ? 'text-yellow-500' : 'text-green-500'}`} />
                                        <span>{report.status}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View Report</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}