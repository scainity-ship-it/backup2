
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, TrendingUp, Book, User, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const borrowingTrendData = [
  { name: 'Jan', checkouts: 400 },
  { name: 'Feb', checkouts: 300 },
  { name: 'Mar', checkouts: 500 },
  { name: 'Apr', checkouts: 450 },
  { name: 'May', checkouts: 600 },
  { name: 'Jun', checkouts: 550 },
];

const popularBooksData = [
  { name: 'The Great Gatsby', borrows: 120 },
  { name: '1984', borrows: 98 },
  { name: 'To Kill a Mockingbird', borrows: 85 },
  { name: 'A Brief History of Time', borrows: 75 },
  { name: 'The Catcher in the Rye', borrows: 60 },
];


export default function LibraryReportsPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Library Analytics</CardTitle>
                        <CardDescription>Visualize library usage, popular genres, and borrowing trends.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <Select defaultValue="this-year">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by Time" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="last-month">Last Month</SelectItem>
                                <SelectItem value="this-term">This Term</SelectItem>
                                <SelectItem value="this-year">This Year</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button>
                           <Download className="mr-2 h-4 w-4" />
                           Export Report
                        </Button>
                    </div>
                </CardHeader>
            </Card>

             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Checkouts</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2,800</div>
                        <p className="text-xs text-muted-foreground">+15% from last term</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Most Popular Book</CardTitle>
                        <Book className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-lg font-bold">The Great Gatsby</div>
                        <p className="text-xs text-muted-foreground">120 checkouts this year</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Most Active Reader</CardTitle>
                        <User className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Alice Johnson</div>
                        <p className="text-xs text-muted-foreground">25 books checked out</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Most Popular Genre</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Science Fiction</div>
                        <p className="text-xs text-muted-foreground">35% of all checkouts</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Borrowing Trend</CardTitle>
                        <CardDescription>Total book checkouts per month.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <LineChart data={borrowingTrendData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Line type="monotone" dataKey="checkouts" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Top 5 Most Borrowed Books</CardTitle>
                         <CardDescription>Based on checkouts this academic year.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={popularBooksData} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={150} />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Bar dataKey="borrows" name="Total Borrows" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}