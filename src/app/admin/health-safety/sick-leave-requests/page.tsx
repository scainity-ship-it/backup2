
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Check, X, FileText, User, Calendar } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const leaveRequests = [
    { id: 'SL001', studentName: 'Alice Johnson', class: 'Grade 8A', requestDate: '2024-07-29', leaveDate: '2024-07-29', reason: 'Fever and cold', status: 'Approved' },
    { id: 'SL002', studentName: 'Bob Williams', class: 'Grade 9B', requestDate: '2024-07-28', leaveDate: '2024-07-29', reason: 'Stomach ache', status: 'Pending' },
    { id: 'SL003', studentName: 'Charlie Brown', class: 'Grade 10A', requestDate: '2024-07-27', leaveDate: '2024-07-27', reason: 'Not specified', status: 'Rejected' },
    { id: 'SL004', studentName: 'David Miller', class: 'Grade 8A', requestDate: '2024-07-29', leaveDate: '2024-07-30', reason: 'Doctor Appointment', status: 'Pending' },
];

export default function SickLeaveRequestsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Student Sick Leave Requests</CardTitle>
                <CardDescription>Review and manage student sick leave submissions from parents.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="pending">
                    <TabsList>
                        <TabsTrigger value="pending">Pending</TabsTrigger>
                        <TabsTrigger value="approved">Approved</TabsTrigger>
                        <TabsTrigger value="rejected">Rejected</TabsTrigger>
                    </TabsList>
                    <TabsContent value="pending" className="mt-4">
                        <LeaveTable requests={leaveRequests.filter(r => r.status === 'Pending')} />
                    </TabsContent>
                    <TabsContent value="approved" className="mt-4">
                        <LeaveTable requests={leaveRequests.filter(r => r.status === 'Approved')} />
                    </TabsContent>
                    <TabsContent value="rejected" className="mt-4">
                        <LeaveTable requests={leaveRequests.filter(r => r.status === 'Rejected')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function LeaveTable({ requests }: { requests: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Date of Leave</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requests.map((request) => (
                    <TableRow key={request.id}>
                        <TableCell>
                            <div className="font-medium flex items-center gap-2"><User className="h-4 w-4"/> {request.studentName}</div>
                            <div className="text-xs text-muted-foreground ml-6">Requested: {request.requestDate}</div>
                        </TableCell>
                        <TableCell>{request.class}</TableCell>
                        <TableCell>
                            <div className="flex items-center gap-2"><Calendar className="h-4 w-4"/>{request.leaveDate}</div>
                        </TableCell>
                        <TableCell>{request.reason}</TableCell>
                        <TableCell>
                            <Badge variant={request.status === 'Approved' ? 'default' : request.status === 'Pending' ? 'secondary' : 'destructive'}>
                                {request.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="icon"><FileText className="h-4 w-4" /></Button>
                           {request.status === 'Pending' && (
                               <>
                                   <Button variant="ghost" size="icon" className="text-green-500"><Check className="h-4 w-4" /></Button>
                                   <Button variant="ghost" size="icon" className="text-red-500"><X className="h-4 w-4" /></Button>
                               </>
                           )}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}