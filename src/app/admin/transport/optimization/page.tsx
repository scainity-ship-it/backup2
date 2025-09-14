
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wand, Route, Fuel, Clock, BarChart } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function RouteOptimizationPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Route Optimization Tool</CardTitle>
                    <CardDescription>Optimize bus routes for time and fuel efficiency.</CardDescription>
                </CardHeader>
                <CardContent className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
                    <div className="lg:col-span-2">
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select Routes to Optimize (All)" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Routes</SelectItem>
                                <SelectItem value="route-a">Route A</SelectItem>
                                <SelectItem value="route-b">Route B</SelectItem>
                                <SelectItem value="route-c">Route C</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Optimize For: Time" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="time">Time</SelectItem>
                                <SelectItem value="fuel">Fuel</SelectItem>
                                <SelectItem value="balanced">Balanced</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="lg:col-span-2">
                         <Button className="w-full">
                            <Wand className="mr-2 h-4 w-4" />
                            Run Optimization
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Optimization Results</CardTitle>
                    <CardDescription>AI-powered suggestions for improving route efficiency.</CardDescription>
                </CardHeader>
                 <CardContent className="grid md:grid-cols-3 gap-6">
                     <Card className="bg-muted/50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Total Routes Analyzed</CardTitle>
                            <Route className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">12</div>
                            <p className="text-xs text-muted-foreground">Covering 250 stops</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-muted/50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Est. Time Saved</CardTitle>
                            <Clock className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-500">4.5 hours/week</div>
                            <p className="text-xs text-muted-foreground">Across all routes</p>
                        </CardContent>
                    </Card>
                     <Card className="bg-muted/50">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Est. Fuel Saved</CardTitle>
                            <Fuel className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold text-green-500">25 Gallons/week</div>
                            <p className="text-xs text-muted-foreground">~8% reduction in fuel costs</p>
                        </CardContent>
                    </Card>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Route-wise Improvement</CardTitle>
                    <CardDescription>Detailed breakdown of suggested improvements for each route.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Route A</h4>
                                <p className="text-sm text-muted-foreground">Minor re-ordering of 3 stops suggested.</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-green-500">+12 min saved</p>
                                <p className="text-sm text-green-500">+0.8 gal saved</p>
                            </div>
                            <Button variant="secondary" size="sm">View Suggestion</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Route B</h4>
                                <p className="text-sm text-muted-foreground">Combine with Route E, merge 5 stops.</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-green-500">+35 min saved</p>
                                <p className="text-sm text-green-500">+2.1 gal saved</p>
                            </div>
                            <Button variant="secondary" size="sm">View Suggestion</Button>
                        </div>
                        <div className="flex items-center justify-between p-3 rounded-lg border">
                            <div>
                                <h4 className="font-semibold">Route C</h4>
                                <p className="text-sm text-muted-foreground">No significant improvement found.</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm">No change</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}