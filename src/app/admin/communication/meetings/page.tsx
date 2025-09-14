
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Clock, User, Check, X, Video } from "lucide-react";
import * as React from 'react';
import { Badge } from "@/components/ui/badge";

const upcomingMeetings = [
    { id: 1, parent: 'Mrs. Johnson', student: 'Alice (Grade 8A)', teacher: 'Mr. Williams', date: '2024-08-05', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, parent: 'Mr. Davis', student: 'David (Grade 9B)', teacher: 'Ms. Clark', date: '2024-08-05', time: '11:30 AM', status: 'Pending' },
    { id: 3, parent: 'Ms. Garcia', student: 'Frank (Grade 10A)', teacher: 'Mr. Smith', date: '2024-08-06', time: '02:00 PM', status: 'Confirmed' },
];

const requests = [
    { id: 4, parent: 'Mr. Miller', student: 'Eve (Grade 11C)', teacher: 'Ms. Jones', requestedOn: '2024-08-01' },
];

export default function MeetingSchedulerPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Upcoming Meetings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {upcomingMeetings.map(meeting => (
                            <div key={meeting.id} className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="space-y-1">
                                    <p className="font-semibold">{meeting.parent} (Parent of {meeting.student})</p>
                                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <User className="h-4 w-4"/> With: {meeting.teacher}
                                    </p>
                                    <p className="text-sm text-muted-foreground flex items-center gap-2">
                                        <Clock className="h-4 w-4"/> {meeting.date} at {meeting.time}
                                    </p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                     <Badge variant={meeting.status === 'Confirmed' ? 'default' : 'secondary'}>{meeting.status}</Badge>
                                      <Button variant="outline" size="sm" className="flex items-center gap-2">
                                        <Video className="h-4 w-4"/> Join Call
                                      </Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>

                 <Card>
                    <CardHeader>
                        <CardTitle>Pending Requests</CardTitle>
                        <CardDescription>Parents have requested these meetings. Please confirm a time.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {requests.map(req => (
                             <div key={req.id} className="flex items-center justify-between p-4 border rounded-lg">
                                <div className="space-y-1">
                                    <p className="font-semibold">{req.parent} (Parent of {req.student})</p>
                                    <p className="text-sm text-muted-foreground">With: {req.teacher}</p>
                                     <p className="text-xs text-muted-foreground">Requested on: {req.requestedOn}</p>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="outline" size="sm">Reschedule</Button>
                                    <Button size="sm">Confirm</Button>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>My Calendar</CardTitle>
                         <CardDescription>Your availability for meetings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border"
                        />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}