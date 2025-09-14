
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, CreditCard, Download } from "lucide-react";

const invoices = [
    { id: 'INV-2024-007', date: '2024-07-01', amount: '$499.00', status: 'Paid' },
    { id: 'INV-2024-006', date: '2024-06-01', amount: '$499.00', status: 'Paid' },
    { id: 'INV-2024-005', date: '2024-05-01', amount: '$499.00', status: 'Paid' },
];

export default function BillingSettingsPage() {
    return (
        <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Current Plan</CardTitle>
                        <CardDescription>You are currently on the <span className="font-bold text-primary">Enterprise Plan</span>.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-4xl font-bold">$499 <span className="text-lg text-muted-foreground font-normal">/ month</span></p>
                        <ul className="mt-4 space-y-2 text-sm text-muted-foreground list-disc pl-5">
                            <li>Unlimited Students &amp; Staff</li>
                            <li>All AI Features</li>
                            <li>Priority Support</li>
                            <li>Advanced Security</li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button variant="outline">Upgrade Plan</Button>
                    </CardFooter>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Payment Method</CardTitle>
                         <CardDescription>Your primary payment method for the subscription.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 p-4 border rounded-lg">
                            <CreditCard className="h-8 w-8 text-muted-foreground" />
                            <div>
                                <p className="font-semibold">Visa ending in 1234</p>
                                <p className="text-sm text-muted-foreground">Expires 12/2026</p>
                            </div>
                        </div>
                    </CardContent>
                     <CardFooter>
                        <Button variant="outline"><PlusCircle className="mr-2 h-4 w-4"/> Add New Card</Button>
                    </CardFooter>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Billing History</CardTitle>
                    <CardDescription>Download your past invoices.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Invoice ID</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {invoices.map(invoice => (
                                <TableRow key={invoice.id}>
                                    <TableCell className="font-mono">{invoice.id}</TableCell>
                                    <TableCell>{invoice.date}</TableCell>
                                    <TableCell>{invoice.amount}</TableCell>
                                    <TableCell><Badge>{invoice.status}</Badge></TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-4 w-4"/>
                                        </Button>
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