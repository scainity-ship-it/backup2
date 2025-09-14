
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Search, Calendar as CalendarIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import * as React from "react";


const visitorLogs = [
    { id: 'V001', name: 'John Smith', purpose: 'Parent-Teacher Meeting', visiting: 'Mr. Williams', checkIn: '2024-07-29 09:05 AM', checkOut: '2024-07-29 10:00 AM', status: 'Checked Out' },
    { id: 'V002', name: 'Jane Doe', purpose: 'Admission Inquiry', visiting: 'Front Desk', checkIn: '2024-07-29 10:15 AM', checkOut: '', status: 'Checked In' },
    { id: 'V003', name: 'Peter Jones', purpose: 'Delivery', visiting: 'Admin Office', checkIn: '2024-07-29 11:30 AM', checkOut: '2024-07-29 11:45 AM', status: 'Checked Out' },
    { id: 'V004', name: 'Mary Lee', purpose: 'Guest Lecture', visiting: 'Principal', checkIn: '2024-07-29 01:00 PM', checkOut: '', status: 'Checked In' },
];

export default function VisitorManagementPage() {
    const [date, setDate] = React.useState<Date>();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Visitor Management</CardTitle>
                <CardDescription>Track and manage all visitors entering the premises.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search visitors..." className="pl-8" />
                        </div>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "w-[240px] justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    mode="single"
                                    selected={date}
                                    onSelect={setDate}
                                    initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                     <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Visitor Entry
                    </Button>
                </div>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Visitor ID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Purpose</TableHead>
                            <TableHead>Whom to Visit</TableHead>
                            <TableHead>Check-in Time</TableHead>
                            <TableHead>Check-out Time</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {visitorLogs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.id}</TableCell>
                                <TableCell>{log.name}</TableCell>
                                <TableCell>{log.purpose}</TableCell>
                                <TableCell>{log.visiting}</TableCell>
                                <TableCell>{log.checkIn}</TableCell>
                                <TableCell>{log.checkOut || 'N/A'}</TableCell>
                                <TableCell>
                                    <Badge variant={log.status === 'Checked In' ? 'default' : 'secondary'} className={log.status === 'Checked In' ? 'bg-green-500/20 text-green-700' : ''}>
                                        {log.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    {log.status === 'Checked In' && (
                                         <Button variant="outline" size="sm">Check Out</Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}