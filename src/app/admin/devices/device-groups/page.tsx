
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2, Sun, Moon, Power, Layers } from "lucide-react";

const groups = [
    {
        name: 'All Attendance Scanners',
        description: 'Includes all RFID and Biometric scanners.',
        deviceCount: 12,
        icon: Layers
    },
    {
        name: 'First Floor Lights',
        description: 'All smart lights on the first floor.',
        deviceCount: 25,
        icon: Layers
    },
    {
        name: 'Main Building AC',
        description: 'All air conditioning units in the main academic building.',
        deviceCount: 15,
        icon: Layers
    },
];

const scenes = [
    {
        name: 'School Day Start',
        description: 'Turns on lights and AC in all classrooms.',
        icon: Sun
    },
    {
        name: 'School Day End',
        description: 'Turns off all non-essential lights and devices.',
        icon: Moon
    },
    {
        name: 'Emergency Shutdown',
        description: 'Immediately turns off all selected devices.',
        icon: Power
    },
];

export default function DeviceGroupsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Device Groups</CardTitle>
                        <CardDescription>Group devices together for easier management and bulk actions.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New Group
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {groups.map(group => (
                        <Card key={group.name}>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <group.icon className="h-5 w-5 text-primary"/>
                                    {group.name}
                                </CardTitle>
                                <CardDescription>{group.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="text-lg font-bold">{group.deviceCount} Devices</div>
                                <p className="text-xs text-muted-foreground">in this group</p>
                            </CardContent>
                            <div className="p-4 pt-0 flex gap-2">
                                 <Button variant="outline" size="sm" className="w-full">Manage</Button>
                                 <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                            </div>
                        </Card>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Scenes</CardTitle>
                        <CardDescription>Create one-click scenes to control multiple device groups at once.</CardDescription>
                    </div>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New Scene
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                     {scenes.map(scene => (
                        <Card key={scene.name} className="flex flex-col">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-3">
                                    <scene.icon className="h-5 w-5 text-primary"/>
                                    {scene.name}
                                </CardTitle>
                                <CardDescription>{scene.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <Button className="w-full">Activate Scene</Button>
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}