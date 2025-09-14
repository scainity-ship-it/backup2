
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Zap, Lightbulb, Wind, Sun, AlertTriangle } from "lucide-react";

const energyUsageData = [
  { name: 'Jan', usage: 4500 },
  { name: 'Feb', usage: 4200 },
  { name: 'Mar', usage: 4800 },
  { name: 'Apr', usage: 5200 },
  { name: 'May', usage: 6100 },
  { name: 'Jun', usage: 6500 },
];

const usageByBuildingData = [
  { name: 'Main Building', usage: 12000 },
  { name: 'Science Wing', usage: 8500 },
  { name: 'Sports Complex', usage: 9800 },
  { name: 'Hostel A', usage: 7200 },
  { name: 'Library', usage: 4500 },
];

export default function EnergyUsageDashboardPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Energy Usage Dashboard</CardTitle>
                        <CardDescription>Monitor and analyze energy consumption across the campus.</CardDescription>
                    </div>
                     <Select defaultValue="this-year">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Filter by Time" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="last-month">Last Month</SelectItem>
                            <SelectItem value="this-month">This Month</SelectItem>
                            <SelectItem value="this-year">This Year</SelectItem>
                        </SelectContent>
                    </Select>
                </CardHeader>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Consumption</CardTitle>
                        <Zap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">35.3 MWh</div>
                        <p className="text-xs text-muted-foreground">This year to date</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Lighting</CardTitle>
                        <Lightbulb className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">45%</div>
                        <p className="text-xs text-muted-foreground">Of total consumption</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">HVAC</CardTitle>
                        <Wind className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">35%</div>
                        <p className="text-xs text-muted-foreground">Of total consumption</p>
                    </CardContent>
                </Card>
                 <Card className="bg-yellow-500/10 border-yellow-500/50">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-yellow-700">AI Alert</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-yellow-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-800">Peak Usage</div>
                        <p className="text-xs text-yellow-600">Unusual spike detected in Sports Complex</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                 <Card>
                    <CardHeader>
                        <CardTitle>Monthly Energy Consumption (kWh)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                             <LineChart data={energyUsageData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Line type="monotone" dataKey="usage" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Consumption by Building (kWh)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={usageByBuildingData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                                <Legend />
                                <Bar dataKey="usage" name="Energy Usage" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}