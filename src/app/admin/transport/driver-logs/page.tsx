
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, ListFilter, Calendar as CalendarIcon, UserCheck, UserX } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import * as React from "react";

const driverLogs = [
    { id: 'D001', name: 'John Smith', date: '2024-07-29', status: 'Present', route: 'Route A', hours: 8.2 },
    { id: 'D002', name: 'Mike Johnson', date: '2024-07-29', status: 'Present', route: 'Route B', hours: 7.9 },
    { id: 'D003', name: 'Sarah Connor', date: '2024-07-29', status: 'Absent', route: 'N/A', hours: 0 },
    { id: 'D004', name: 'James Wilson', date: '2024-07-29', status: 'Present', route: 'Route C', hours: 8.0 },
    { id: 'D005', name: 'Emily Clark', date: '2024-07-29', status: 'Late', route: 'Route D', hours: 7.5 },
];

export default function DriverAttendancePage() {
    const [date, setDate] = React.useState<Date>();

    return (
        <Card>
            <CardHeader>
                <CardTitle>Driver Attendance & Logs</CardTitle>
                <CardDescription>Track daily attendance and work hours for all drivers.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search drivers..." className="pl-8" />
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
                </div>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Driver ID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead>Assigned Route</TableHead>
                            <TableHead>Logged Hours</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {driverLogs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-medium">{log.id}</TableCell>
                                <TableCell>{log.name}</TableCell>
                                <TableCell>{log.date}</TableCell>
                                <TableCell>{log.route}</TableCell>
                                <TableCell>{log.hours.toFixed(1)}</TableCell>
                                <TableCell>
                                    <Badge variant={log.status === 'Present' ? 'default' : log.status === 'Absent' ? 'destructive' : 'secondary'}>
                                         {log.status === 'Present' ? <UserCheck className="mr-1 h-3 w-3" /> : <UserX className="mr-1 h-3 w-3" />}
                                        {log.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View Log</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}