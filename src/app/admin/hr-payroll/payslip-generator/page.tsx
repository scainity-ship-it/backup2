
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileDown, Send, User, Calendar } from "lucide-react";
import Image from "next/image";

export default function PayslipGeneratorPage() {
    return (
        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Generate Payslips</CardTitle>
                    <CardDescription>Generate individual or bulk payslips for a specific payroll period.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <label htmlFor="period">Payroll Period</label>
                        <Select>
                            <SelectTrigger id="period">
                                <SelectValue placeholder="Select Month/Year" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="jul-2024">July 2024</SelectItem>
                                <SelectItem value="jun-2024">June 2024</SelectItem>
                                <SelectItem value="may-2024">May 2024</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="employee">Select Employee (Optional)</label>
                        <Select>
                            <SelectTrigger id="employee">
                                <SelectValue placeholder="All Employees" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Employees</SelectItem>
                                <SelectItem value="T001">John Doe (T001)</SelectItem>
                                <SelectItem value="T002">Jane Smith (T002)</SelectItem>
                            </SelectContent>
                        </Select>
                         <p className="text-xs text-muted-foreground">Leave empty to generate for all employees in the selected period.</p>
                    </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                    <Button className="w-full">
                        <FileDown className="mr-2 h-4 w-4" />
                        Generate & Download PDF
                    </Button>
                    <Button variant="outline" className="w-full">
                         <Send className="mr-2 h-4 w-4" />
                        Send to Employees
                    </Button>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Payslip Preview</CardTitle>
                    <CardDescription>A preview of the generated payslip will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="border rounded-lg p-6 bg-background">
                        <header className="flex justify-between items-center pb-4 border-b">
                            <div>
                                <h3 className="text-xl font-bold">Your School Name</h3>
                                <p className="text-sm text-muted-foreground">123 Main Street, Anytown</p>
                            </div>
                            <Image src="https://i.ibb.co/60zGKzk8/Main-logo.png" alt="School Logo" width={60} height={60} data-ai-hint="school logo" />
                        </header>
                        <div className="my-4">
                            <h4 className="text-center font-bold text-lg">Payslip for July 2024</h4>
                        </div>
                        <div className="flex justify-between text-sm mb-4">
                            <div>
                                <p><strong>Employee:</strong> John Doe (T001)</p>
                                <p><strong>Role:</strong> Math Teacher</p>
                            </div>
                             <div>
                                <p><strong>Pay Date:</strong> 2024-07-28</p>
                                <p><strong>Pay Period:</strong> 2024-07-01 to 2024-07-31</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 border-t border-b py-2">
                             <div>
                                <h5 className="font-bold mb-2">Earnings</h5>
                                <div className="flex justify-between text-sm"><p>Basic Salary</p> <p>$1,800.00</p></div>
                                <div className="flex justify-between text-sm"><p>Allowances</p> <p>$200.00</p></div>
                                <div className="flex justify-between text-sm font-bold border-t mt-1 pt-1"><p>Gross Earnings</p> <p>$2,000.00</p></div>
                            </div>
                            <div>
                                <h5 className="font-bold mb-2">Deductions</h5>
                                <div className="flex justify-between text-sm"><p>Tax</p> <p>$150.00</p></div>
                                <div className="flex justify-between text-sm"><p>Provident Fund</p> <p>$100.00</p></div>
                                 <div className="flex justify-between text-sm font-bold border-t mt-1 pt-1"><p>Total Deductions</p> <p>$250.00</p></div>
                            </div>
                        </div>
                         <div className="mt-4 text-right">
                             <p className="text-sm">Net Salary</p>
                            <p className="text-2xl font-bold">$1,750.00</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}