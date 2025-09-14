
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ListFilter, PlusCircle, Printer, Send } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const invoices = [
    { id: 'INV-001', student: 'Alice Johnson', class: 'Grade 8A', amount: 1200, dueDate: '2024-08-01', status: 'Paid' },
    { id: 'INV-002', student: 'Bob Williams', class: 'Grade 9B', amount: 1400, dueDate: '2024-08-01', status: 'Overdue' },
    { id: 'INV-003', student: 'Charlie Brown', class: 'Grade 10A', amount: 1550, dueDate: '2024-08-01', status: 'Paid' },
    { id: 'INV-004', student: 'David Miller', class: 'Grade 8A', amount: 1250, dueDate: '2024-08-15', status: 'Pending' },
    { id: 'INV-005', student: 'Eve Davis', class: 'Grade 11C', amount: 1600, dueDate: '2024-08-01', status: 'Overdue' },
];

export default function InvoicesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Invoices & Receipts</CardTitle>
                    <CardDescription>Track all student invoices and payment receipts.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Generate Invoice
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search by student or invoice ID..." className="pl-8" />
                        </div>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">
                                    <ListFilter className="mr-2 h-4 w-4" />
                                    Filter by Status
                                </Button>
                            </DropdownMenuTrigger>
                             <DropdownMenuContent align="end">
                                <DropdownMenuCheckboxItem>Paid</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Pending</DropdownMenuCheckboxItem>
                                <DropdownMenuCheckboxItem>Overdue</DropdownMenuCheckboxItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Class</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell>{invoice.student}</TableCell>
                                <TableCell>{invoice.class}</TableCell>
                                <TableCell>${invoice.amount.toFixed(2)}</TableCell>
                                <TableCell>{invoice.dueDate}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        invoice.status === 'Paid' ? 'default' : 
                                        invoice.status === 'Overdue' ? 'destructive' : 
                                        'secondary'
                                    }>
                                        {invoice.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                   <Button variant="ghost" size="icon"><Printer className="h-4 w-4" /></Button>
                                   <Button variant="ghost" size="icon"><Send className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}