
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Wand, Calendar, VenetianMask, AlertCircle, Printer, Download } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const periods = ["9:00 AM", "10:00 AM", "11:00 AM", "1:00 PM", "2:00 PM"];
const sampleTimetable = [
  // Monday
  ['Math', 'Science', 'History', 'English', 'Art'],
  // Tuesday
  ['Science', 'English', 'Math', 'History', 'PE'],
  // Wednesday
  ['History', 'Math', 'English', 'Science', 'Music'],
  // Thursday
  ['English', 'History', 'Science', 'Math', 'Drama'],
  // Friday
  ['PE', 'Science', 'Math', 'English', 'History'],
];


export default function TimetablePage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Timetable Generator</CardTitle>
                    <CardDescription>Generate a conflict-free timetable for the entire school in minutes.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="flex items-start gap-3">
                           <Calendar className="h-5 w-5 text-muted-foreground mt-1" />
                           <div>
                               <p className="font-medium">Total Periods</p>
                               <p className="text-xs text-muted-foreground">450 periods scheduled per week.</p>
                           </div>
                        </div>
                         <div className="flex items-start gap-3">
                           <VenetianMask className="h-5 w-5 text-muted-foreground mt-1" />
                           <div>
                               <p className="font-medium">Teacher Utilization</p>
                               <p className="text-xs text-muted-foreground">Average 92% utilization.</p>
                           </div>
                        </div>
                        <div className="flex items-start gap-3">
                           <AlertCircle className="h-5 w-5 text-muted-foreground mt-1" />
                           <div>
                               <p className="font-medium">Conflicts Detected</p>
                               <p className="text-xs text-muted-foreground">0 conflicts found in current timetable.</p>
                           </div>
                        </div>
                        <div>
                             <Button className="w-full">
                                <Wand className="mr-2 h-4 w-4" />
                                Generate with AI
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Master Timetable</CardTitle>
                        <CardDescription>View the master timetable. Select a class to see its specific schedule.</CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                         <Select defaultValue="grade-8a">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select a Class" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="grade-8a">Grade 8 - Section A</SelectItem>
                                <SelectItem value="grade-8b">Grade 8 - Section B</SelectItem>
                                <SelectItem value="grade-9a">Grade 9 - Section A</SelectItem>
                            </SelectContent>
                        </Select>
                         <Button variant="outline" size="icon"><Printer className="h-4 w-4"/></Button>
                         <Button variant="outline" size="icon"><Download className="h-4 w-4"/></Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Day</TableHead>
                                {periods.map(period => <TableHead key={period}>{period}</TableHead>)}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                           {days.map((day, dayIndex) => (
                                <TableRow key={day}>
                                    <TableCell className="font-medium">{day}</TableCell>
                                    {sampleTimetable[dayIndex].map((subject, periodIndex) => (
                                         <TableCell key={`${day}-${periodIndex}`}>
                                            <div className="font-medium">{subject}</div>
                                            <div className="text-xs text-muted-foreground">Mr. Smith</div>
                                        </TableCell>
                                    ))}
                                </TableRow>
                           ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}