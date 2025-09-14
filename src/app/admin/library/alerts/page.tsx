
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Send, User, Book, DollarSign, Wand, Bell, Mail } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";

const overdueBooks = [
    { id: 'TXN004', student: 'David Miller (S004)', book: 'The Great Gatsby', dueDate: '2024-07-15', daysOverdue: 15, fine: '$7.50', risk: 'High' },
    { id: 'TXN008', student: 'Grace Lee (S008)', book: 'To Kill a Mockingbird', dueDate: '2024-07-25', daysOverdue: 5, fine: '$2.50', risk: 'Medium' },
    { id: 'TXN012', student: 'Henry Wilson (S012)', book: 'The Catcher in the Rye', dueDate: '2024-07-29', daysOverdue: 1, fine: '$0.50', risk: 'Low' },
    { id: 'TXN005', student: 'Ivy Chen (S005)', book: 'Pride and Prejudice', dueDate: '2024-07-10', daysOverdue: 20, fine: '$10.00', risk: 'Critical' },
];

export default function DueFineAlertsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle className="flex items-center gap-2"><Bell className="text-destructive"/> Overdue & Fine Alerts</CardTitle>
                    <CardDescription>Manage overdue books and send automated reminders to students and parents.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button>
                        <Send className="mr-2 h-4 w-4" />
                        Send Reminders to Selected
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-[50px]">
                                <Checkbox />
                            </TableHead>
                            <TableHead>Student</TableHead>
                            <TableHead>Book Title</TableHead>
                            <TableHead>Days Overdue</TableHead>
                            <TableHead>Fine Accrued</TableHead>
                            <TableHead>AI Risk Level</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {overdueBooks.map((item) => (
                            <TableRow key={item.id} className={item.risk === 'Critical' ? 'bg-red-500/20' : item.risk === 'High' ? 'bg-red-500/10' : ''}>
                                <TableCell>
                                    <Checkbox />
                                </TableCell>
                                <TableCell className="font-medium flex items-center gap-2">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                    {item.student}
                                </TableCell>
                                 <TableCell className="font-medium flex items-center gap-2">
                                    <Book className="h-4 w-4 text-muted-foreground" />
                                    {item.book}
                                </TableCell>
                                <TableCell>{item.daysOverdue}</TableCell>
                                <TableCell>
                                    <div className="flex items-center gap-1">
                                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                                        {item.fine}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Badge variant={item.risk === 'Low' ? 'default' : 'destructive'} className="capitalize">
                                        <Wand className="mr-1 h-3 w-3" />
                                        {item.risk}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                   <Button variant="outline" size="sm" className="mr-2"><Mail className="mr-2 h-4 w-4" /> Email</Button>
                                   <Button variant="outline" size="sm"><Bell className="mr-2 h-4 w-4" /> Push</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}