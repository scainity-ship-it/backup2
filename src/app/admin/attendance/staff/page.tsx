
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";

const staffAttendanceData = [
    { id: 'T001', name: 'Bob Williams', role: 'Teacher', status: 'Present' },
    { id: 'T002', name: 'Frank Garcia', role: 'Teacher', status: 'Present' },
    { id: 'A002', name: 'Grace Lee', role: 'Admin', status: 'On Leave' },
    { id: 'T003', name: 'Hannah White', role: 'Teacher', status: 'Present' },
    { id: 'L001', name: 'Ian Green', role: 'Librarian', status: 'Half Day' },
];

export default function StaffAttendancePage() {
    const [date, setDate] = React.useState<Date>(new Date());

    return (
        <Card>
            <CardHeader>
                <CardTitle>Staff Attendance</CardTitle>
                <CardDescription>Track daily attendance for all staff members.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn("w-[240px] justify-start text-left font-normal", !date && "text-muted-foreground")}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="flex items-center gap-2">
                         <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search staff..." className="pl-8" />
                        </div>
                        <Button variant="outline">Export Report</Button>
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Staff ID</TableHead>
                            <TableHead>Staff Name</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {staffAttendanceData.map((staff) => (
                            <TableRow key={staff.id}>
                                <TableCell className="font-medium">{staff.id}</TableCell>
                                <TableCell>{staff.name}</TableCell>
                                <TableCell>{staff.role}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        staff.status === 'Present' ? 'default' :
                                        staff.status === 'On Leave' ? 'destructive' :
                                        'secondary'
                                    }>
                                        {staff.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View Details</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}