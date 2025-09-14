
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const activityLogs = [
    { id: 1, user: 'Admin (A001)', action: 'Logged In', ip: '192.168.1.1', timestamp: '2024-07-29 08:00 AM', status: 'Success' },
    { id: 2, user: 'Alice Johnson (S001)', action: 'Viewed Assignments', ip: '203.0.113.25', timestamp: '2024-07-29 08:15 AM', status: 'Success' },
    { id: 3, user: 'Bob Williams (T001)', action: 'Updated Grades for Class 8A', ip: '198.51.100.10', timestamp: '2024-07-29 08:30 AM', status: 'Success' },
    { id: 4, user: 'System', action: 'Failed Login Attempt (user: test)', ip: '10.0.0.5', timestamp: '2024-07-29 08:35 AM', status: 'Failure' },
    { id: 5, user: 'Charlie Brown (A001)', action: 'Exported User List', ip: '192.168.1.1', timestamp: '2024-07-29 09:00 AM', status: 'Success' },
    { id: 6, user: 'Frank Garcia (T002)', action: 'Logged Out', ip: '198.51.100.12', timestamp: '2024-07-29 09:02 AM', status: 'Success' },
    { id: 7, user: 'dhanu (A002)', action: 'Login Anomaly Detected', ip: '210.1.1.1', timestamp: '2024-07-29 09:05 AM', status: 'Anomaly' },
];

export default function UserActivityPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>User Activity Tracker</CardTitle>
                <CardDescription>Monitor user actions and system events in real-time.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by user or action..." className="pl-8" />
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <ListFilter className="mr-2 h-4 w-4" />
                                    Filter
                                </Button>
                            </DropdownMenuTrigger>
                             <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuCheckboxItem checked>Success</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Failure</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Anomaly</DropdownMenuCheckboxItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>User</TableHead>
                            <TableHead>Action</TableHead>
                            <TableHead>IP Address</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {activityLogs.map((log) => (
                            <TableRow key={log.id} className={log.status === 'Anomaly' ? 'bg-yellow-500/10' : ''}>
                                <TableCell className="font-medium">{log.user}</TableCell>
                                <TableCell>{log.action}</TableCell>
                                <TableCell>{log.ip}</TableCell>
                                <TableCell>{log.timestamp}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        log.status === 'Success' ? 'default' : 
                                        log.status === 'Failure' ? 'destructive' : 
                                        'outline'
                                    } className={
                                        log.status === 'Anomaly' ? 'border-yellow-500 text-yellow-500' : ''
                                    }>
                                        {log.status}
                                    </Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}