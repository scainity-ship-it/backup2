
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Clock, PlusCircle, Building, Projector, Laptop } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const bookings = [
    { time: '09:00 - 10:00', event: 'Grade 8 Science', resource: 'Room 203', status: 'Booked' },
    { time: '10:00 - 11:00', event: 'History Dept Meeting', resource: 'Conference Hall', status: 'Booked' },
    { time: '11:00 - 12:00', event: 'Available', resource: '', status: 'Available' },
    { time: '12:00 - 13:00', event: 'Laptop Cart A', resource: 'Mr. Smith', status: 'Booked' },
    { time: '13:00 - 14:00', event: 'Available', resource: '', status: 'Available' },
    { time: '14:00 - 15:00', event: 'Auditorium Practice', resource: 'Auditorium', status: 'Booked' },
];

export default function RoomDeviceBookingPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Resource Calendar</CardTitle>
                         <CardDescription>Select a date to view bookings.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="rounded-md border p-0"
                        />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>New Booking</CardTitle>
                    </CardHeader>
                    <CardContent>
                         <Button className="w-full">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Book a Room or Device
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Bookings for {date ? date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : ''}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {bookings.map(booking => (
                                <div key={booking.time} className="flex items-center p-4 border rounded-lg gap-4">
                                    <div className="flex flex-col items-center w-24">
                                        <Clock className="h-5 w-5 text-muted-foreground" />
                                        <p className="font-semibold text-sm mt-1">{booking.time}</p>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold">{booking.event}</p>
                                        <p className="text-sm text-muted-foreground">{booking.resource}</p>
                                    </div>
                                    <Badge variant={booking.status === 'Booked' ? 'secondary' : 'default'} className={booking.status === 'Available' ? 'bg-green-100 text-green-800' : ''}>{booking.status}</Badge>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}