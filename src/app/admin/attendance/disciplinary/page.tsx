
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const disciplinaryActions = [
    { id: 'D001', studentId: 'S003', studentName: 'Charlie Brown', reason: 'Repeated unauthorized absence', actionTaken: 'Warning Issued', date: '2024-07-28', status: 'Resolved' },
    { id: 'D002', studentId: 'S042', studentName: 'Jane Smith', reason: 'Exceeded late arrival limit', actionTaken: 'Parent Meeting Scheduled', date: '2024-07-29', status: 'Pending' },
    { id: 'D003', studentId: 'S102', studentName: 'William Davis', reason: 'Extended unnotified absence', actionTaken: 'Suspension', date: '2024-07-25', status: 'Resolved' },
    { id: 'D004', studentId: 'S021', studentName: 'Emily Brown', reason: 'Skipping classes', actionTaken: 'Detention Assigned', date: '2024-07-22', status: 'Resolved' },
];

export default function DisciplinaryTrackingPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Disciplinary Tracking</CardTitle>
                    <CardDescription>Log and manage disciplinary actions related to attendance.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Action
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Case ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Reason</TableHead>
                            <TableHead>Action Taken</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Details</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {disciplinaryActions.map((action) => (
                            <TableRow key={action.id}>
                                <TableCell className="font-medium">{action.id}</TableCell>
                                <TableCell>
                                    <div>
                                        <p>{action.studentName}</p>
                                        <p className="text-xs text-muted-foreground">{action.studentId}</p>
                                    </div>
                                </TableCell>
                                <TableCell>{action.reason}</TableCell>
                                <TableCell>{action.actionTaken}</TableCell>
                                <TableCell>{action.date}</TableCell>
                                <TableCell>
                                    <Badge variant={action.status === 'Resolved' ? 'default' : 'secondary'}>
                                        {action.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon">
                                        <FileText className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}