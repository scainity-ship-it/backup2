
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Send, Phone, Wand, User, DollarSign } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

const overdueStudents = [
    { id: 'S002', name: 'Bob Williams', class: 'Grade 9B', amount: 1400, daysOverdue: 15, risk: 'High' },
    { id: 'S005', name: 'Eve Davis', class: 'Grade 11C', amount: 1600, daysOverdue: 25, risk: 'High' },
    { id: 'S012', name: 'Grace Hall', class: 'Grade 10A', amount: 850, daysOverdue: 8, risk: 'Medium' },
    { id: 'S023', name: 'Harry King', class: 'Grade 7B', amount: 1100, daysOverdue: 5, risk: 'Low' },
    { id: 'S031', name: 'Ivy Scott', class: 'Grade 9A', amount: 1400, daysOverdue: 18, risk: 'High' },
];

export default function OverdueAlertsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Overdue Fee Alerts</CardTitle>
                    <CardDescription>Manage and act on overdue fee payments.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Send Reminders to Selected
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">
                                <Checkbox />
                            </TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead>Amount Overdue</TableHead>
                            <TableHead>Days Overdue</TableHead>
                            <TableHead>AI Risk Level</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {overdueStudents.map((student) => (
                            <TableRow key={student.id}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    {student.name}
                                </TableCell>
                                <TableCell>{student.class}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1">
                                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                                        {student.amount.toFixed(2)}
                                    </div>
                                </TableCell>
                                <TableCell>{student.daysOverdue}</TableCell>
                                <TableCell>
                                    <Badge variant={student.risk === 'High' ? 'destructive' : student.risk === 'Medium' ? 'secondary' : 'default'} className="capitalize">
                                        <Wand className="mr-1 h-3 w-3" />
                                        {student.risk}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                   <Button variant="outline" size="sm" className="mr-2"><Send className="mr-2 h-4 w-4" /> Reminder</Button>
                                   <Button variant="outline" size="sm"><Phone className="mr-2 h-4 w-4" /> Call Log</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}