
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Check, X, FileText, CalendarDays } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const leaveRequests = [
    { id: 'L001', staffName: 'John Doe', type: 'Sick Leave', startDate: '2024-08-01', endDate: '2024-08-02', status: 'Approved' },
    { id: 'L002', staffName: 'Jane Smith', type: 'Annual Leave', startDate: '2024-08-05', endDate: '2024-08-10', status: 'Pending' },
    { id: 'L003', staffName: 'Peter Jones', type: 'Personal Leave', startDate: '2024-07-30', endDate: '2024-07-30', status: 'Rejected' },
    { id: 'L004', staffName: 'Mary Lee', type: 'Sick Leave', startDate: '2024-08-02', endDate: '2024-08-02', status: 'Pending' },
];

export default function LeaveAttendancePage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                        <CalendarDays className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Require attention</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Staff on Leave Today</CardTitle>
                        <X className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1</div>
                         <p className="text-xs text-muted-foreground">Mary Lee (Sick)</p>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Leave & Attendance Management</CardTitle>
                        <CardDescription>Review and manage staff leave requests.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Leave Request
                    </Button>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="pending">
                        <TabsList>
                            <TabsTrigger value="pending">Pending</TabsTrigger>
                            <TabsTrigger value="approved">Approved</TabsTrigger>
                            <TabsTrigger value="rejected">Rejected</TabsTrigger>
                            <TabsTrigger value="all">All Requests</TabsTrigger>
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
                         <TabsContent value="all" className="mt-4">
                            <LeaveTable requests={leaveRequests} />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}


function LeaveTable({ requests }: { requests: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Request ID</TableHead>
                    <TableHead>Staff Member</TableHead>
                    <TableHead>Leave Type</TableHead>
                    <TableHead>Start Date</TableHead>
                    <TableHead>End Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {requests.map((request) => (
                    <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.id}</TableCell>
                        <TableCell>{request.staffName}</TableCell>
                        <TableCell>{request.type}</TableCell>
                        <TableCell>{request.startDate}</TableCell>
                        <TableCell>{request.endDate}</TableCell>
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