
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter, ShieldCheck, ShieldX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";

const paymentLogs = [
    { id: 'TXN-12345', student: 'Alice Johnson', amount: 1200, gateway: 'Stripe', timestamp: '2024-07-28 10:00 AM', status: 'Success' },
    { id: 'TXN-12346', student: 'Bob Williams', amount: 1400, gateway: 'PayPal', timestamp: '2024-07-28 10:05 AM', status: 'Failed' },
    { id: 'TXN-12347', student: 'Charlie Brown', amount: 1550, gateway: 'Stripe', timestamp: '2024-07-28 11:15 AM', status: 'Success' },
    { id: 'TXN-12348', student: 'David Miller', amount: 50, gateway: 'Stripe', timestamp: '2024-07-28 12:00 PM', status: 'Success' },
    { id: 'TXN-12349', student: 'Frank Garcia', amount: 1600, gateway: 'PayPal', timestamp: '2024-07-28 01:30 PM', status: 'Pending' },
];

export default function PaymentGatewayLogsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Payment Gateway Logs</CardTitle>
                <CardDescription>View all transaction logs from integrated payment gateways.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by student or transaction ID..." className="pl-8" />
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <ListFilter className="mr-2 h-4 w-4" />
                                    Filter by Status
                                </Button>
                            </DropdownMenuTrigger>
                             <DropdownMenuContent align="end">
                                <DropdownMenuCheckboxItem>Success</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Failed</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Pending</DropdownMenuCheckboxItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Transaction ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Gateway</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paymentLogs.map((log) => (
                            <TableRow key={log.id}>
                                <TableCell className="font-mono">{log.id}</TableCell>
                                <TableCell>{log.student}</TableCell>
                                <TableCell>${log.amount.toFixed(2)}</TableCell>
                                <TableCell>{log.gateway}</TableCell>
                                <TableCell>{log.timestamp}</TableCell>
                                <TableCell>
                                     <Badge variant={
                                        log.status === 'Success' ? 'default' : 
                                        log.status === 'Failed' ? 'destructive' : 
                                        'secondary'
                                    }>
                                         {log.status === 'Success' ? <ShieldCheck className="mr-1 h-3 w-3" /> : <ShieldX className="mr-1 h-3 w-3" />}
                                        {log.status}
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
    );
}