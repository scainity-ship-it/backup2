
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Area, AreaChart, CartesianGrid } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wand, TrendingUp, TrendingDown, CircleDollarSign } from "lucide-react";

const revenueForecastData = [
  { name: 'Jul', actual: 2390, forecast: 2500 },
  { name: 'Aug', actual: 3490, forecast: 3600 },
  { name: 'Sep', forecast: 4000 },
  { name: 'Oct', forecast: 3800 },
  { name: 'Nov', forecast: 4200 },
  { name: 'Dec', forecast: 4500 },
];

export default function FeeForecastingPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Fee Forecasting</CardTitle>
                    <CardDescription>Predict future fee collections and financial trends using AI.</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-end">
                    <Select defaultValue="next-6-months">
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Select Forecast Period" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="next-3-months">Next 3 Months</SelectItem>
                            <SelectItem value="next-6-months">Next 6 Months</SelectItem>
                            <SelectItem value="next-year">Next Year</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Predicted Revenue (Next Qtr)</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,300</div>
                        <p className="text-xs text-muted-foreground">Based on current enrollment and historical data</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Predicted Expenses (Next Qtr)</CardTitle>
                        <TrendingDown className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$9,800</div>
                        <p className="text-xs text-muted-foreground">Seasonal expense increase accounted for</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Predicted Net Surplus</CardTitle>
                        <CircleDollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">$2,500</div>
                        <p className="text-xs text-muted-foreground">Next quarter forecast</p>
                    </CardContent>
                </Card>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Revenue Forecast vs. Actuals</CardTitle>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <AreaChart data={revenueForecastData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis unit="$" />
                            <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                            <Legend />
                            <defs>
                                <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="forecast" stroke="hsl(var(--primary))" strokeDasharray="5 5" fillOpacity={1} fill="url(#colorForecast)" />
                            <Area type="monotone" dataKey="actual" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.5} />
                        </AreaChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}