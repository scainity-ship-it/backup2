
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Map, MapPin, Wind, Battery, Users, AlertTriangle } from "lucide-react";

// This is a placeholder for a real map component
const MapComponent = () => (
    <div className="w-full h-full bg-muted rounded-md flex items-center justify-center">
        <p className="text-muted-foreground">Map Placeholder</p>
    </div>
);

const buses = [
    { id: 'BUS-01', route: 'Route A', status: 'On Time', speed: '25 mph', battery: '85%', students: 22, alert: null },
    { id: 'BUS-02', route: 'Route B', status: 'Delayed', speed: '15 mph', battery: '92%', students: 18, alert: 'Traffic' },
    { id: 'BUS-03', route: 'Route C', status: 'On Time', speed: '30 mph', battery: '78%', students: 25, alert: null },
    { id: 'BUS-04', route: 'Route D', status: 'Early', speed: '35 mph', battery: '65%', students: 20, alert: null },
    { id: 'BUS-05', route: 'Route A', status: 'Stopped', speed: '0 mph', battery: '55%', students: 24, alert: 'Breakdown' },
];

export default function LiveGpsTrackingPage() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
            <div className="lg:col-span-2">
                <Card className="h-[calc(100vh-10rem)]">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MapPin /> Live Bus Tracking Map</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[90%]">
                         <MapComponent />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle>Fleet Status</CardTitle>
                        <CardDescription>Real-time status of all school buses.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Bus</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Details</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {buses.map(bus => (
                                    <TableRow key={bus.id}>
                                        <TableCell className="font-medium">{bus.id} <span className="text-muted-foreground text-xs block">{bus.route}</span></TableCell>
                                        <TableCell>
                                            <Badge variant={bus.status === 'On Time' ? 'default' : bus.status === 'Delayed' || bus.status === 'Stopped' ? 'destructive' : 'secondary'}>
                                                {bus.status}
                                            </Badge>
                                             {bus.alert && <div className="text-xs text-red-500 flex items-center gap-1 mt-1"><AlertTriangle className="h-3 w-3"/>{bus.alert}</div>}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex flex-col text-xs space-y-1">
                                                <div className="flex items-center gap-1"><Wind className="h-3 w-3" /> {bus.speed}</div>
                                                <div className="flex items-center gap-1"><Battery className="h-3 w-3" /> {bus.battery}</div>
                                                <div className="flex items-center gap-1"><Users className="h-3 w-3" /> {bus.students} students</div>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}