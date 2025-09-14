
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Bot, Globe, UserCheck, ShieldOff } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const anomalies = [
    { id: 'ANM001', type: 'Unusual Login Location', details: 'Admin login from new country: Russia', time: '2024-07-29 09:05 AM', risk: 'High', status: 'Action Required' },
    { id: 'ANM002', type: 'Rapid Grade Changes', details: '15 grades changed for Student S012 in 5 mins', time: '2024-07-28 03:20 PM', risk: 'Critical', status: 'Action Required' },
    { id: 'ANM003', type: 'Multiple Failed Logins', details: '25 failed login attempts for user `principal`', time: '2024-07-28 11:00 AM', risk: 'Medium', status: 'Resolved' },
    { id: 'ANM004', type: 'Large Data Export', details: 'Export of all student data initiated by T004', time: '2024-07-27 10:00 AM', risk: 'High', status: 'Resolved' },
];

export default function AiAnomalyDetectorPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                     <CardTitle className="flex items-center gap-2"><Bot /> AI Anomaly Detector</CardTitle>
                    <CardDescription>Configure and monitor AI-powered security anomaly detection.</CardDescription>
                </CardHeader>
                 <CardContent className="flex items-center justify-between p-4 border-t">
                    <Label htmlFor="detector-status" className="font-semibold">Real-time Detection Status</Label>
                    <div className="flex items-center gap-2">
                        <Switch id="detector-status" defaultChecked />
                        <span className="text-sm text-green-500 font-medium">Active</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Detected Anomalies</CardTitle>
                    <CardDescription>Review and take action on potential security threats identified by the AI.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Event</TableHead>
                                <TableHead>Timestamp</TableHead>
                                <TableHead>Risk Level</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {anomalies.map((item) => (
                                <TableRow key={item.id} className={item.risk === 'Critical' ? 'bg-red-500/20' : item.risk === 'High' ? 'bg-red-500/10' : ''}>
                                    <TableCell>
                                        <p className="font-medium">{item.type}</p>
                                        <p className="text-xs text-muted-foreground">{item.details}</p>
                                    </TableCell>
                                    <TableCell>{item.time}</TableCell>
                                    <TableCell>
                                        <Badge variant={item.risk === 'Medium' ? 'secondary' : 'destructive'}>
                                            <AlertTriangle className="mr-1 h-3 w-3" />
                                            {item.risk}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={item.status === 'Resolved' ? 'default' : 'outline'}>
                                            {item.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                      {item.status === 'Action Required' && (
                                        <div className="flex gap-2 justify-end">
                                            <Button variant="ghost" size="sm"><UserCheck className="mr-1 h-4 w-4"/> Mark as Safe</Button>
                                            <Button variant="destructive" size="sm"><ShieldOff className="mr-1 h-4 w-4"/>Lock Account</Button>
                                        </div>
                                      )}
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