
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BedDouble, PlusCircle, Users, Wrench } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const hostels = [
    { name: 'Boys Hostel A', occupancy: 85, capacity: 100, rooms: 50 },
    { name: 'Boys Hostel B', occupancy: 92, capacity: 120, rooms: 60 },
    { name: 'Girls Hostel A', occupancy: 98, capacity: 100, rooms: 50 },
];

const rooms = [
    { id: 'A101', hostel: 'Boys Hostel A', occupants: 2, capacity: 2, status: 'Occupied' },
    { id: 'A102', hostel: 'Boys Hostel A', occupants: 1, capacity: 2, status: 'Partially Occupied' },
    { id: 'B205', hostel: 'Boys Hostel B', occupants: 0, capacity: 2, status: 'Vacant' },
    { id: 'G110', hostel: 'Girls Hostel A', occupants: 2, capacity: 2, status: 'Occupied' },
];

export default function HostelManagementPage() {
    return (
        <div className="space-y-6">
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {hostels.map(hostel => (
                    <Card key={hostel.name}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{hostel.name}</CardTitle>
                            <BedDouble className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{hostel.occupancy} / {hostel.capacity}</div>
                            <p className="text-xs text-muted-foreground">{hostel.rooms} rooms</p>
                             <Progress value={(hostel.occupancy / hostel.capacity) * 100} className="mt-2 h-2" />
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Room Allocation & Management</CardTitle>
                        <CardDescription>View room status and manage student allocations.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline"><Wrench className="mr-2 h-4 w-4"/>Maintenance</Button>
                        <Button><PlusCircle className="mr-2 h-4 w-4" />Allocate Room</Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Room No.</TableHead>
                                <TableHead>Hostel</TableHead>
                                <TableHead>Occupants</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rooms.map((room) => (
                                <TableRow key={room.id}>
                                    <TableCell className="font-medium">{room.id}</TableCell>
                                    <TableCell>{room.hostel}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Users className="h-4 w-4 text-muted-foreground"/> {room.occupants}/{room.capacity}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                         <Badge variant={room.status === 'Occupied' ? 'default' : room.status === 'Vacant' ? 'outline' : 'secondary'} className={room.status === 'Vacant' ? 'bg-green-100 text-green-800' : ''}>
                                            {room.status}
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
        </div>
    );
}