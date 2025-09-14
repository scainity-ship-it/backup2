
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Cpu, CheckCircle, AlertTriangle, Signal, PlusCircle } from "lucide-react";
import Link from "next/link";
import dynamic from 'next/dynamic';

const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const Legend = dynamic(() => import('recharts').then(mod => mod.Legend), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });

const deviceStatusData = [
  { name: 'Attendance Scanners', online: 10, offline: 2 },
  { name: 'Classroom Controls', online: 25, offline: 1 },
  { name: 'Smart Locks', online: 50, offline: 0 },
  { name: 'CCTV Cameras', online: 48, offline: 2 },
];

const recentAlerts = [
    { device: 'ATTN-05 (Grade 8A)', alert: 'Fingerprint sensor timeout', time: '2 mins ago', severity: 'Medium' },
    { device: 'CCTV-GYM-02', alert: 'Camera offline', time: '15 mins ago', severity: 'High' },
    { device: 'IOT-ROOM-101', alert: 'Projector unresponsive', time: '1 hour ago', severity: 'Low' },
    { device: 'WIFI-AP-LIBRARY', alert: 'High latency detected', time: '2 hours ago', severity: 'Medium' },
];

export default function DeviceDashboardPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>IoT Device Dashboard</CardTitle>
                        <CardDescription>An overview of all connected smart devices on campus.</CardDescription>
                    </div>
                     <Button asChild>
                        <Link href="/admin/devices/add-new-device">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Device
                        </Link>
                    </Button>
                </CardHeader>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Devices</CardTitle>
                        <Cpu className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">135</div>
                        <p className="text-xs text-muted-foreground">Across all categories</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Online Status</CardTitle>
                        <CheckCircle className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">130 / 135</div>
                        <p className="text-xs text-muted-foreground">96% uptime</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-destructive">3</div>
                        <p className="text-xs text-muted-foreground">Require immediate attention</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Network Health</CardTitle>
                        <Signal className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Excellent</div>
                        <p className="text-xs text-muted-foreground">Average signal strength: -45dBm</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Device Status by Type</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <BarChart data={deviceStatusData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Bar dataKey="online" name="Online" stackId="a" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="offline" name="Offline" stackId="a" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Recent Alerts</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Device</TableHead>
                                    <TableHead>Alert</TableHead>
                                    <TableHead>Severity</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentAlerts.map(alert => (
                                    <TableRow key={alert.device}>
                                        <TableCell>
                                            <p className="font-medium">{alert.device}</p>
                                            <p className="text-xs text-muted-foreground">{alert.time}</p>
                                        </TableCell>
                                        <TableCell>{alert.alert}</TableCell>
                                        <TableCell>
                                            <Badge variant={alert.severity === 'High' ? 'destructive' : alert.severity === 'Medium' ? 'secondary' : 'default'}>{alert.severity}</Badge>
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