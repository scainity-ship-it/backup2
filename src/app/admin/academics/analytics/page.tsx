
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GraduationCap, Percent, AlertTriangle } from "lucide-react";
import dynamic from 'next/dynamic';

const ResponsiveContainer = dynamic(() => import('recharts').then(mod => mod.ResponsiveContainer), { ssr: false });
const LineChart = dynamic(() => import('recharts').then(mod => mod.LineChart), { ssr: false });
const BarChart = dynamic(() => import('recharts').then(mod => mod.BarChart), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(mod => mod.CartesianGrid), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(mod => mod.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(mod => mod.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(mod => mod.Tooltip), { ssr: false });
const Legend = dynamic(() => import('recharts').then(mod => mod.Legend), { ssr: false });
const Line = dynamic(() => import('recharts').then(mod => mod.Line), { ssr: false });
const Bar = dynamic(() => import('recharts').then(mod => mod.Bar), { ssr: false });


const overallPerformanceData = [
  { name: 'Term 1', grade: 75 },
  { name: 'Term 2', grade: 82 },
  { name: 'Term 3', grade: 85 },
  { name: 'Term 4', grade: 88 },
];

const subjectPerformanceData = [
  { name: 'Math', avg: 85 },
  { name: 'Science', avg: 92 },
  { name: 'History', avg: 78 },
  { name: 'English', avg: 88 },
  { name: 'Art', avg: 95 },
];


export default function AcademicAnalyticsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Academic Analytics</CardTitle>
                    <CardDescription>Visualize performance trends and gain AI-powered insights.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-end">
                     <div className="flex gap-2">
                        <Select defaultValue="all-grades">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by Grade" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all-grades">All Grades</SelectItem>
                                <SelectItem value="grade-8">Grade 8</SelectItem>
                                <SelectItem value="grade-9">Grade 9</SelectItem>
                                <SelectItem value="grade-10">Grade 10</SelectItem>
                            </SelectContent>
                        </Select>
                         <Select defaultValue="last-year">
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filter by Time" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="last-year">Last Year</SelectItem>
                                <SelectItem value="last-term">Last Term</SelectItem>
                                <SelectItem value="this-year">This Year</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="lg:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Avg. Student Performance</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">86%</div>
                        <p className="text-xs text-muted-foreground">+3% from last term</p>
                    </CardContent>
                </Card>
                <Card className="lg:col-span-1">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pass Percentage</CardTitle>
                        <Percent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">95%</div>
                        <p className="text-xs text-muted-foreground">+1.2% from last term</p>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-1 bg-yellow-500/10 border-yellow-500/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-yellow-700 dark:text-yellow-400">AI Alert: Students at Risk</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-800 dark:text-yellow-300">12 Students</div>
                        <p className="text-xs text-yellow-600 dark:text-yellow-400/80">Identified with declining performance</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Overall Performance Trend</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <LineChart data={overallPerformanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis unit="%" />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Line type="monotone" dataKey="grade" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Subject-wise Performance</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={subjectPerformanceData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis unit="%" />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Bar dataKey="avg" name="Average Score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
