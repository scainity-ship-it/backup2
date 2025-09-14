
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, Area, AreaChart, CartesianGrid } from "recharts";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wand, AlertCircle, TrendingUp, Shield, Activity } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const fluPredictionData = [
  { name: 'Wk1', cases: 2 },
  { name: 'Wk2', cases: 3 },
  { name: 'Wk3', cases: 1 },
  { name: 'Wk4', cases: 4 },
  { name: 'Wk5 (Pred)', cases: 7, prediction: true },
  { name: 'Wk6 (Pred)', cases: 10, prediction: true },
];

export default function AiHealthPredictionsPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Health Predictions</CardTitle>
                    <CardDescription>Forecast health trends and potential outbreaks to take proactive measures.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <div className="grid gap-6 md:grid-cols-3">
                        <Card className="bg-yellow-500/10 border-yellow-500/50">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-yellow-700 dark:text-yellow-400">Flu Outbreak Risk</CardTitle>
                                <AlertCircle className="h-4 w-4 text-yellow-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-yellow-800 dark:text-yellow-300">High</div>
                                <p className="text-xs text-yellow-600 dark:text-yellow-400/80">Predicted increase in cases next week</p>
                            </CardContent>
                        </Card>
                         <Card className="bg-muted/50">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Allergy Season</CardTitle>
                                <Activity className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">Medium</div>
                                <p className="text-xs text-muted-foreground">Pollen count expected to rise</p>
                            </CardContent>
                        </Card>
                         <Card className="bg-muted/50">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Overall Health Index</CardTitle>
                                <Shield className="h-4 w-4 text-green-500" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold text-green-600 dark:text-green-500">Good</div>
                                <p className="text-xs text-muted-foreground">General student health is stable</p>
                            </CardContent>
                        </Card>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Influenza (Flu) Case Forecast</CardTitle>
                    <CardDescription>Weekly reported cases and AI-powered forecast for the next 2 weeks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                        <LineChart data={fluPredictionData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" />
                            <YAxis allowDecimals={false}/>
                            <Tooltip contentStyle={{ background: 'hsl(var(--background))', border: '1px solid hsl(var(--border))' }} />
                            <Legend />
                            <Line type="monotone" dataKey="cases" name="Cases" stroke="hsl(var(--primary))" strokeWidth={2} activeDot={{ r: 8 }} />
                             <Line type="monotone" dataKey="cases" name="Predicted Cases" stroke="hsl(var(--primary))" strokeDasharray="5 5" dot={false} activeDot={false} connectNulls={false} data={fluPredictionData.filter(p => p.prediction)} />
                        </LineChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
}