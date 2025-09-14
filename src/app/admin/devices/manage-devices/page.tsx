
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, PlusCircle, Trash2, Settings, ListFilter, Cpu, Fingerprint, Lock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const devices = [
    { id: 'ATTN-01', name: 'Main Entrance Scanner', type: 'Attendance Scanner', ip: '192.168.1.101', status: 'Online', version: '1.2.0' },
    { id: 'ATTN-02', name: 'Library Entrance Scanner', type: 'Attendance Scanner', ip: '192.168.1.102', status: 'Online', version: '1.2.0' },
    { id: 'CCTRL-101', name: 'Room 101 Controls', type: 'Classroom Control', ip: '192.168.2.50', status: 'Online', version: '2.0.1' },
    { id: 'LOCK-101', name: 'Room 101 Smart Lock', type: 'Smart Lock', ip: '192.168.2.51', status: 'Offline', version: '1.0.5' },
    { id: 'CCTV-GYM', name: 'Gym Camera 1', type: 'CCTV Camera', ip: '192.168.3.12', status: 'Online', version: '3.5.1' },
    { id: 'ATTN-03', name: 'Staff Room Scanner', type: 'Attendance Scanner', ip: '192.168.1.103', status: 'Needs Update', version: '1.1.5' },
];

const getIconForType = (type: string) => {
    switch(type) {
        case 'Attendance Scanner': return <Fingerprint className="h-4 w-4" />;
        case 'Smart Lock': return <Lock className="h-4 w-4" />;
        default: return <Cpu className="h-4 w-4" />;
    }
}

export default function ManageDevicesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Manage Devices</CardTitle>
                    <CardDescription>View, configure, and manage all connected smart devices.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Device
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by name, ID, or IP address..." className="pl-8" />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Type
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Device Type</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem>Attendance Scanner</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Classroom Control</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Smart Lock</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>CCTV Camera</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Device</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>IP Address</TableHead>
                            <TableHead>Firmware</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {devices.map((device) => (
                            <TableRow key={device.id}>
                                <TableCell>
                                    <p className="font-medium">{device.name}</p>
                                    <p className="text-xs text-muted-foreground font-mono">{device.id}</p>
                                </TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-2">
                                        {getIconForType(device.type)}
                                        {device.type}
                                    </div>
                                </TableCell>
                                <TableCell className="font-mono">{device.ip}</TableCell>
                                <TableCell className="font-mono">{device.version}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        device.status === 'Online' ? 'default' : 
                                        device.status === 'Offline' ? 'destructive' : 
                                        'secondary'
                                    } className={device.status === 'Needs Update' ? 'bg-yellow-500/20 text-yellow-600' : ''}>
                                        {device.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><Settings className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
