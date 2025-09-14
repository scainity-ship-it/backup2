
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FileDown, Calendar, Users, Percent, Filter } from "lucide-react";
import * as React from "react";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function AttendanceReportsPage() {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(2024, 0, 20),
        to: addDays(new Date(2024, 0, 20), 20),
    });

    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle>Attendance Report Generator</CardTitle>
                <CardDescription>Generate detailed attendance reports for specific classes, date ranges, and criteria.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <Label>Report Type</Label>
                        <Select defaultValue="summary">
                            <SelectTrigger>
                                <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="summary">Attendance Summary</SelectItem>
                                <SelectItem value="detail">Detailed Log</SelectItem>
                                <SelectItem value="absentee">Absenteeism Report</SelectItem>
                                <SelectItem value="latecomers">Latecomers Report</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-1">
                        <Label>Date Range</Label>
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                    date.to ? (
                                    <>
                                        {format(date.from, "LLL dd, y")} -{" "}
                                        {format(date.to, "LLL dd, y")}
                                    </>
                                    ) : (
                                    format(date.from, "LLL dd, y")
                                    )
                                ) : (
                                    <span>Pick a date</span>
                                )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                <div className="space-y-1">
                    <Label>Select Classes/Sections</Label>
                     <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Select one or more classes" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Classes</SelectItem>
                            <SelectItem value="g8">All Grade 8</SelectItem>
                            <SelectItem value="g8a">Grade 8 - Section A</SelectItem>
                            <SelectItem value="g9a">Grade 9 - Section A</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                 <div className="space-y-2">
                    <Label>Include</Label>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                         <div className="flex items-center space-x-2">
                            <Checkbox id="percentage" defaultChecked />
                            <Label htmlFor="percentage" className="flex items-center gap-1"><Percent className="h-4 w-4"/> Overall Percentage</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="present" defaultChecked />
                            <Label htmlFor="present">Present Days</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="absent" defaultChecked />
                            <Label htmlFor="absent">Absent Days</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="late" />
                            <Label htmlFor="late">Late Arrivals</Label>
                        </div>
                    </div>
                </div>

            </CardContent>
            <CardFooter>
                 <Button className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Generate & Download Report
                </Button>
            </CardFooter>
        </Card>
    );
}