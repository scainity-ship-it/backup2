
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter, Calendar as CalendarIcon, User, Terminal, Globe } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

const auditLogs = [
    { id: 1, user: 'Admin (A001)', action: 'Logged In', ip: '192.168.1.1', timestamp: '2024-07-29 08:00 AM', status: 'Success' },
    { id: 2, user: 'Alice Johnson (S001)', action: 'Viewed Assignments', ip: '203.0.113.25', timestamp: '2024-07-29 08:15 AM', status: 'Success' },
    { id: 3, user: 'Bob Williams (T001)', action: 'Updated Grades for Class 8A', ip: '198.51.100.10', timestamp: '2024-07-29 08:30 AM', status: 'Success' },
    { id: 4, user: 'System', action: 'Failed Login Attempt (user: test)', ip: '10.0.0.5', timestamp: '2024-07-29 08:35 AM', status: 'Failure' },
    { id: 5, user: 'Admin (A001)', action: 'Exported User List', ip: '192.168.1.1', timestamp: '2024-07-29 09:00 AM', status: 'Success' },
    { id: 7, user: 'dhanu (A002)', action: 'Login Anomaly Detected', ip: '210.1.1.1', timestamp: '2024-07-29 09:05 AM', status: 'Anomaly' },
    { id: 6, user: 'Frank Garcia (T002)', action: 'Deleted assignment "ASG005"', ip: '198.51.100.12', timestamp: '2024-07-29 09:02 AM', status: 'Critical' },
];

export default function AuditTrailPage() {
    const [date, setDate] = React.useState<Date>();

    return (
        <Card>
            <CardHeader>
                <CardTitle>System Audit Trail</CardTitle>
                <CardDescription>A chronological record of all actions and events within the system.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by user, action, or IP..." className="pl-8" />
                        </div>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button variant={"outline"} className={cn(!date && "text-muted-foreground")}>
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                     <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Action Type
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuCheckboxItem>Login/Logout</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Create</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Update</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Delete</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Export</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Timestamp</TableHead>
                            <TableHead>User</TableHead>
                            <TableHead>Action</TableHead>
                            <TableHead>IP Address</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {auditLogs.map((log) => (
                            <TableRow key={log.id} className={log.status === 'Anomaly' ? 'bg-yellow-500/10' : log.status === 'Critical' ? 'bg-red-500/10' : ''}>
                                <TableCell>{log.timestamp}</TableCell>
                                <TableCell className="font-medium flex items-center gap-2"><User className="h-4 w-4"/>{log.user}</TableCell>
                                <TableCell><Terminal className="h-4 w-4 inline-block mr-2"/>{log.action}</TableCell>
                                <TableCell className="font-mono"><Globe className="h-4 w-4 inline-block mr-2"/>{log.ip}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        log.status === 'Success' ? 'default' : 
                                        (log.status === 'Failure' || log.status === 'Critical') ? 'destructive' : 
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