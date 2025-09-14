
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Wrench, Fuel, ShieldCheck, ShieldAlert } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const vehicles = [
    { id: 'BUS-01', model: 'Tata Marcopolo', lastService: '2024-06-15', nextService: '2024-09-15', status: 'Good', mileage: 12540 },
    { id: 'BUS-02', model: 'Ashok Leyland', lastService: '2024-07-01', nextService: '2024-10-01', status: 'Good', mileage: 8900 },
    { id: 'BUS-03', model: 'Eicher Starline', lastService: '2024-05-20', nextService: '2024-08-20', status: 'Service Due', mileage: 15230 },
    { id: 'BUS-04', model: 'SML Isuzu', lastService: '2024-07-10', nextService: '2024-10-10', status: 'Good', mileage: 7500 },
    { id: 'BUS-05', model: 'Tata Marcopolo', lastService: '2024-04-10', nextService: '2024-07-10', status: 'Service Overdue', mileage: 22500 },
];

export default function VehicleHealthPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Vehicle Health & Maintenance</CardTitle>
                    <CardDescription>Track the health and maintenance schedule of the entire fleet.</CardDescription>
                </div>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Log Maintenance
                </Button>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Vehicle ID</TableHead>
                            <TableHead>Model</TableHead>
                            <TableHead>Last Service</TableHead>
                            <TableHead>Next Service</TableHead>
                            <TableHead>Mileage</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {vehicles.map((vehicle) => (
                            <TableRow key={vehicle.id}>
                                <TableCell className="font-medium">{vehicle.id}</TableCell>
                                <TableCell>{vehicle.model}</TableCell>
                                <TableCell>{vehicle.lastService}</TableCell>
                                <TableCell>{vehicle.nextService}</TableCell>
                                <TableCell>{vehicle.mileage.toLocaleString()} mi</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        vehicle.status === 'Good' ? 'default' : 
                                        vehicle.status.includes('Due') ? 'destructive' : 'secondary'
                                    }>
                                        {vehicle.status === 'Good' ? <ShieldCheck className="mr-1 h-3 w-3" /> : <ShieldAlert className="mr-1 h-3 w-3" />}
                                        {vehicle.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                   <Button variant="ghost" size="sm"><Wrench className="mr-2 h-4 w-4" /> Service Log</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}