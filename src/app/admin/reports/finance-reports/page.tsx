
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FileDown, Calendar, CircleDollarSign } from "lucide-react";
import * as React from "react";
import { DateRange } from "react-day-picker";
import { addDays, format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function FinanceReportsPage() {
    const [date, setDate] = React.useState<DateRange | undefined>({
        from: new Date(2024, 0, 1),
        to: new Date(),
    });

    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle>Financial Report Generator</CardTitle>
                <CardDescription>Generate financial reports for different categories and time periods.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <Label>Report Type</Label>
                        <Select defaultValue="fee-collection">
                            <SelectTrigger>
                                <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="fee-collection">Fee Collection Report</SelectItem>
                                <SelectItem value="expense">Expense Report</SelectItem>
                                <SelectItem value="income-statement">Income Statement</SelectItem>
                                <SelectItem value="balance-sheet">Balance Sheet</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-1">
                        <Label>Date Range</Label>
                         <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date?.from ? (
                                    date.to ? (
                                    <>
                                        {format(date.from, "LLL dd, y")} -{" "}
                                        {format(date.to, "LLL dd, y")}
                                    </>
                                    ) : (
                                    format(date.from, "LLL dd, y")
                                    )
                                ) : (
                                    <span>Pick a date</span>
                                )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                initialFocus
                                mode="range"
                                defaultMonth={date?.from}
                                selected={date}
                                onSelect={setDate}
                                numberOfMonths={2}
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Report Fields</Label>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
                         <div className="flex items-center space-x-2">
                            <Checkbox id="summary" defaultChecked />
                            <Label htmlFor="summary">Include Summary</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="itemized" defaultChecked />
                            <Label htmlFor="itemized">Itemized Transactions</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="comparison" />
                            <Label htmlFor="comparison">Comparison to Previous Period</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="charts" />
                            <Label htmlFor="charts">Include Charts/Graphs</Label>
                        </div>
                    </div>
                </div>

            </CardContent>
            <CardFooter>
                 <Button className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Generate & Download Report
                </Button>
            </CardFooter>
        </Card>
    );
}