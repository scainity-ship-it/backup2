
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Book, User, ArrowUpRight, ArrowDownLeft, Clock, BookOpen, AlertCircle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const recentActivity = [
    { id: 'TXN001', student: 'Alice Johnson (S001)', book: 'The Laws of Physics', date: '2024-07-30', type: 'Issued', status: 'On Time' },
    { id: 'TXN002', student: 'Bob Williams (S002)', book: 'A Brief History of Time', date: '2024-07-30', type: 'Returned', status: 'Returned' },
    { id: 'TXN003', student: 'Charlie Brown (S003)', book: '1984', date: '2024-07-28', type: 'Issued', status: 'Due Soon' },
    { id: 'TXN004', student: 'David Miller (S004)', book: 'The Great Gatsby', date: '2024-07-25', type: 'Issued', status: 'Overdue' },
];

export default function LibraryDashboardPage() {
    return (
        <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Books</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12,540</div>
                        <p className="text-xs text-muted-foreground">across 1,800 unique titles</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Books Issued</CardTitle>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">450</div>
                        <p className="text-xs text-muted-foreground">+32 in last 7 days</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Books Returned</CardTitle>
                        <ArrowDownLeft className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">380</div>
                        <p className="text-xs text-muted-foreground">+25 in last 7 days</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
                        <AlertCircle className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-destructive">25</div>
                        <p className="text-xs text-muted-foreground">Total fines: $150.00</p>
                    </CardContent>
                </Card>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Recent Library Activity</CardTitle>
                        <CardDescription>Monitor the latest book transactions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Student</TableHead>
                                    <TableHead>Book Title</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentActivity.map((activity) => (
                                    <TableRow key={activity.id}>
                                        <TableCell className="font-medium">{activity.student}</TableCell>
                                        <TableCell>{activity.book}</TableCell>
                                        <TableCell>{activity.date}</TableCell>
                                        <TableCell>
                                            <Badge variant={activity.type === 'Issued' ? 'default' : 'secondary'}>
                                                {activity.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={activity.status === 'Overdue' ? 'destructive' : 'outline'}>
                                                {activity.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Issue/Return Book</CardTitle>
                        <CardDescription>Quickly process book transactions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="issue">
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="issue">Issue</TabsTrigger>
                                <TabsTrigger value="return">Return</TabsTrigger>
                            </TabsList>
                            <TabsContent value="issue" className="space-y-4 pt-4">
                                 <div className="space-y-1">
                                    <label htmlFor="issue-book-id">Book ID / ISBN</label>
                                    <Input id="issue-book-id" placeholder="Scan or enter book ID" />
                                </div>
                                <div className="space-y-1">
                                    <label htmlFor="issue-student-id">Student ID</label>
                                    <Input id="issue-student-id" placeholder="Scan or enter student ID" />
                                </div>
                                <Button className="w-full">Issue Book</Button>
                            </TabsContent>
                            <TabsContent value="return" className="space-y-4 pt-4">
                                <div className="space-y-1">
                                    <label htmlFor="return-book-id">Book ID / ISBN</label>
                                    <Input id="return-book-id" placeholder="Scan or enter book ID" />
                                </div>
                                <Button className="w-full">Return Book</Button>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}