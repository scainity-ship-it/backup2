
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, User, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

const alerts = [
    { id: 'S015', name: 'John Doe', class: 'Grade 10B', issue: 'Absent for 3 consecutive days', risk: 'High' },
    { id: 'S042', name: 'Jane Smith', class: 'Grade 9A', issue: 'Frequent late arrivals (4 times this week)', risk: 'Medium' },
    { id: 'S088', name: 'Mike Johnson', class: 'Grade 11C', issue: 'Unusual drop in attendance pattern', risk: 'Medium' },
    { id: 'S021', name: 'Emily Brown', class: 'Grade 8A', issue: 'Missed first period twice this week', risk: 'Low' },
    { id: 'S102', name: 'William Davis', class: 'Grade 12A', issue: 'Absent for 5 consecutive days', risk: 'Critical' },
];

export default function AbsenteeismAlertsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><AlertTriangle className="text-destructive"/> AI-Powered Absenteeism Alerts</CardTitle>
                <CardDescription>Proactively identify students with concerning attendance patterns.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead>AI Detected Issue</TableHead>
                            <TableHead>Risk Level</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {alerts.map((alert) => (
                            <TableRow key={alert.id} className={alert.risk === 'Critical' ? 'bg-red-500/20' : alert.risk === 'High' ? 'bg-red-500/10' : alert.risk === 'Medium' ? 'bg-yellow-500/10' : ''}>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground"/>
                                    <div>
                                        <p>{alert.name}</p>
                                        <p className="text-xs text-muted-foreground">{alert.id}</p>
                                    </div>
                                </TableCell>
                                <TableCell>{alert.class}</TableCell>
                                <TableCell>{alert.issue}</TableCell>
                                <TableCell>
                                    <Badge variant={alert.risk === 'Low' ? 'default' : 'destructive'}>
                                        {alert.risk}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm" className="mr-2">View Profile</Button>
                                    <Button variant="outline" size="sm"><MessageSquare className="mr-2 h-4 w-4"/> Notify Parent</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}