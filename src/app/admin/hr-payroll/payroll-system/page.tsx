
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DollarSign, FileCog, History, CirclePlay, CircleCheck } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";

const payrollRuns = [
    { id: 'PAY-JUL2024', month: 'July 2024', status: 'Completed', date: '2024-07-28', total: 75250.00, employees: 48 },
    { id: 'PAY-JUN2024', month: 'June 2024', status: 'Completed', date: '2024-06-28', total: 75000.00, employees: 48 },
    { id: 'PAY-MAY2024', month: 'May 2024', status: 'Completed', date: '2024-05-28', total: 74800.00, employees: 47 },
];

export default function PayrollSystemPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Payroll Processing</CardTitle>
                    <CardDescription>Run payroll, review history, and manage salary structures.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="run">
                        <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="run">Run Payroll</TabsTrigger>
                            <TabsTrigger value="history">History</TabsTrigger>
                            <TabsTrigger value="structures">Salary Structures</TabsTrigger>
                        </TabsList>
                        <TabsContent value="run" className="mt-6">
                            <RunPayroll />
                        </TabsContent>
                        <TabsContent value="history" className="mt-6">
                            <PayrollHistory />
                        </TabsContent>
                        <TabsContent value="structures" className="mt-6">
                             <p className="text-muted-foreground text-center py-8">Salary structure management coming soon.</p>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}

function RunPayroll() {
    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Run Payroll for August 2024</CardTitle>
                <CardDescription>Follow the steps to process the payroll for the current month.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="flex items-start gap-4">
                     <div className="flex flex-col items-center gap-1">
                        <div className="h-8 w-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">1</div>
                        <div className="h-16 w-px bg-border"></div>
                     </div>
                     <div>
                        <h4 className="font-semibold">Verify Attendance & Leave</h4>
                        <p className="text-sm text-muted-foreground mb-2">Ensure all staff attendance and leave data for August is finalized.</p>
                        <Button variant="outline">Verify Data</Button>
                     </div>
                 </div>
                  <div className="flex items-start gap-4">
                     <div className="flex flex-col items-center gap-1">
                        <div className="h-8 w-8 rounded-full bg-muted border flex items-center justify-center">2</div>
                        <div className="h-16 w-px bg-border"></div>
                     </div>
                     <div>
                        <h4 className="font-semibold">Calculate Payroll</h4>
                        <p className="text-sm text-muted-foreground mb-2">The system will calculate salaries, deductions, and bonuses.</p>
                        <Button variant="outline" disabled>Calculate</Button>
                     </div>
                 </div>
                  <div className="flex items-start gap-4">
                     <div className="flex flex-col items-center">
                        <div className="h-8 w-8 rounded-full bg-muted border flex items-center justify-center">3</div>
                     </div>
                     <div>
                        <h4 className="font-semibold">Review & Approve</h4>
                        <p className="text-sm text-muted-foreground mb-2">Review the final payroll summary and approve for disbursal.</p>
                        <Button disabled>Approve & Disburse</Button>
                     </div>
                 </div>
            </CardContent>
        </Card>
    );
}

function PayrollHistory() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Run ID</TableHead>
                    <TableHead>Month</TableHead>
                    <TableHead>Date Processed</TableHead>
                    <TableHead>Employees</TableHead>
                    <TableHead>Total Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {payrollRuns.map((run) => (
                    <TableRow key={run.id}>
                        <TableCell className="font-mono">{run.id}</TableCell>
                        <TableCell>{run.month}</TableCell>
                        <TableCell>{run.date}</TableCell>
                        <TableCell>{run.employees}</TableCell>
                        <TableCell className="font-medium">${run.total.toFixed(2)}</TableCell>
                        <TableCell>
                             <Badge>
                                 <CircleCheck className="mr-1 h-3 w-3"/>
                                {run.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost" size="sm">View Details</Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}