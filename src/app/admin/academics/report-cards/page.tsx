
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter, Printer, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const reportCards = [
    { id: 'RC-G8-001', class: 'Grade 8A', status: 'Approved', releasedOn: '2024-07-20' },
    { id: 'RC-G8-002', class: 'Grade 8B', status: 'Pending Approval', releasedOn: 'N/A' },
    { id: 'RC-G9-001', class: 'Grade 9A', status: 'Draft', releasedOn: 'N/A' },
    { id: 'RC-G9-002', class: 'Grade 9B', status: 'Approved', releasedOn: '2024-07-21' },
    { id: 'RC-G10-001', class: 'Grade 10A', status: 'Pending Approval', releasedOn: 'N/A' },
];

export default function ReportCardsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Report Card Approval & Release</CardTitle>
                    <CardDescription>Manage the lifecycle of report cards from draft to release.</CardDescription>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Printer className="mr-2 h-4 w-4" /> Bulk Print</Button>
                    <Button><Send className="mr-2 h-4 w-4" /> Bulk Release</Button>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="all">
                    <div className="flex justify-between items-center mb-4">
                         <TabsList>
                            <TabsTrigger value="all">All</TabsTrigger>
                            <TabsTrigger value="draft">Draft</TabsTrigger>
                            <TabsTrigger value="pending">Pending Approval</TabsTrigger>
                            <TabsTrigger value="approved">Approved & Released</TabsTrigger>
                        </TabsList>
                        <div className="flex items-center gap-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search by class..." className="pl-8" />
                            </div>
                            <Button variant="outline" size="icon">
                                <Filter className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                     <TabsContent value="all">
                        <ReportCardTable reports={reportCards} />
                    </TabsContent>
                     <TabsContent value="draft">
                        <ReportCardTable reports={reportCards.filter(r => r.status === 'Draft')} />
                    </TabsContent>
                     <TabsContent value="pending">
                        <ReportCardTable reports={reportCards.filter(r => r.status === 'Pending Approval')} />
                    </TabsContent>
                     <TabsContent value="approved">
                        <ReportCardTable reports={reportCards.filter(r => r.status === 'Approved')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function ReportCardTable({ reports }: { reports: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Class</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Released On</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {reports.map((report) => (
                    <TableRow key={report.id}>
                        <TableCell className="font-medium">{report.id}</TableCell>
                        <TableCell>{report.class}</TableCell>
                        <TableCell>
                             <Badge variant={
                                report.status === 'Approved' ? 'default' : 
                                report.status === 'Pending Approval' ? 'destructive' : 
                                'secondary'
                            }>
                                {report.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{report.releasedOn}</TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="sm">View</Button>
                            {report.status === 'Pending Approval' && <Button variant="ghost" size="sm" className="text-green-500">Approve</Button>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}