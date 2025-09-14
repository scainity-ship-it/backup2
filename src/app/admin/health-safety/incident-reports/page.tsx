
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, FileText, AlertTriangle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const incidents = [
    { id: 'INC001', type: 'Injury', location: 'Playground', date: '2024-07-29', status: 'Resolved', severity: 'Low' },
    { id: 'INC002', type: 'Safety Hazard', location: 'Lab 2', date: '2024-07-28', status: 'Under Investigation', severity: 'Medium' },
    { id: 'INC003', type: 'Bullying', location: 'Hallway', date: '2024-07-27', status: 'Resolved', severity: 'Medium' },
    { id: 'INC004', type: 'Property Damage', location: 'Gym', date: '2024-07-26', status: 'Closed', severity: 'High' },
    { id: 'INC005', type: 'Medical', location: 'Cafeteria', date: '2024-07-29', status: 'Resolved', severity: 'Low' },
];

export default function IncidentReportsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Incident Reports</CardTitle>
                    <CardDescription>Log, track, and manage all campus incidents.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Incident Report
                </Button>
            </CardHeader>
            <CardContent>
                 <Tabs defaultValue="open">
                    <TabsList>
                        <TabsTrigger value="open">Open Incidents</TabsTrigger>
                        <TabsTrigger value="resolved">Resolved / Closed</TabsTrigger>
                        <TabsTrigger value="all">All Incidents</TabsTrigger>
                    </TabsList>
                    <TabsContent value="open" className="mt-4">
                        <IncidentTable incidents={incidents.filter(i => i.status === 'Under Investigation')} />
                    </TabsContent>
                    <TabsContent value="resolved" className="mt-4">
                        <IncidentTable incidents={incidents.filter(i => i.status === 'Resolved' || i.status === 'Closed')} />
                    </TabsContent>
                    <TabsContent value="all" className="mt-4">
                        <IncidentTable incidents={incidents} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function IncidentTable({ incidents }: { incidents: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Case ID</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {incidents.map((incident) => (
                    <TableRow key={incident.id} className={incident.severity === 'High' ? 'bg-red-500/10' : incident.severity === 'Medium' ? 'bg-yellow-500/10' : ''}>
                        <TableCell className="font-mono">{incident.id}</TableCell>
                        <TableCell>{incident.type}</TableCell>
                        <TableCell>{incident.location}</TableCell>
                        <TableCell>{incident.date}</TableCell>
                        <TableCell>
                             <Badge variant={incident.severity === 'Low' ? 'default' : 'destructive'}>
                                 <AlertTriangle className="mr-1 h-3 w-3" />
                                {incident.severity}
                            </Badge>
                        </TableCell>
                         <TableCell>
                             <Badge variant={incident.status === 'Resolved' || incident.status === 'Closed' ? 'default' : 'secondary'}>
                                {incident.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="sm"><FileText className="mr-2 h-4 w-4"/> View Report</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}