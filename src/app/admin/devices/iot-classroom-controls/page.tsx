
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lightbulb, Fan, Thermometer, Projector, Lock, Unlock, Wind, Presentation, CheckCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const classrooms = [
    { 
        name: 'Room 101 - Grade 8A', 
        status: 'Occupied',
        devices: [
            { name: 'Main Lights', icon: Lightbulb, state: true },
            { name: 'Air Conditioning', icon: Fan, state: true, value: 22 },
            { name: 'Projector', icon: Projector, state: false },
            { name: 'Smart Lock', icon: Unlock, state: false },
        ]
    },
     { 
        name: 'Room 203 - Science Lab', 
        status: 'Vacant',
        devices: [
            { name: 'Lab Lights', icon: Lightbulb, state: false },
            { name: 'Ventilation', icon: Wind, state: true, value: 50 },
            { name: 'Main Projector', icon: Presentation, state: false },
            { name: 'Door Lock', icon: Lock, state: true },
        ]
    },
    { 
        name: 'Room 305 - Auditorium', 
        status: 'In Use',
        devices: [
            { name: 'Stage Lights', icon: Lightbulb, state: true, value: 80 },
            { name: 'HVAC System', icon: Fan, state: true, value: 24 },
            { name: 'Main Screen', icon: Projector, state: true },
            { name: 'All Doors', icon: Lock, state: true },
        ]
    },
];

export default function IotClassroomControlsPage() {
    return (
        <div className="space-y-6">
            <Card>
                 <CardHeader>
                    <CardTitle>IoT Classroom Controls</CardTitle>
                    <CardDescription>Remotely monitor and control all smart devices across the campus.</CardDescription>
                </CardHeader>
            </Card>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {classrooms.map(room => (
                    <Card key={room.name}>
                        <CardHeader>
                            <CardTitle className="text-lg">{room.name}</CardTitle>
                            <CardDescription className="flex items-center gap-1">
                                {room.status === 'Vacant' ? <CheckCircle className="h-4 w-4 text-green-500" /> : <AlertCircle className="h-4 w-4 text-yellow-500" />}
                                {room.status}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {room.devices.map(device => (
                                <div key={device.name} className="flex items-center justify-between">
                                    <Label htmlFor={`${room.name}-${device.name}`} className="flex items-center gap-2">
                                        <device.icon className="h-5 w-5 text-muted-foreground" />
                                        <span>{device.name}</span>
                                    </Label>
                                    <div className="flex items-center gap-2">
                                    {typeof device.value === 'number' && (
                                        <span className="text-sm font-medium w-12 text-right">
                                            {device.value}{device.name.includes('tion') ? '%' : '°C'}
                                        </span>
                                     )}
                                     <Switch id={`${room.name}-${device.name}`} checked={device.state} />
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}