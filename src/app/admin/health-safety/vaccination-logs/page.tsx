
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, PlusCircle, ShieldCheck, ShieldX, Upload, ListFilter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const vaccinationRecords = [
    { studentId: 'S001', studentName: 'Alice Johnson', vaccine: 'MMR', dose: '2nd Dose', date: '2023-08-15', status: 'Verified' },
    { studentId: 'S002', studentName: 'Bob Williams', vaccine: 'Hepatitis B', dose: '3rd Dose', date: '2024-01-20', status: 'Verified' },
    { studentId: 'S003', studentName: 'Charlie Brown', vaccine: 'Tetanus', dose: 'Booster', date: '2024-05-10', status: 'Pending' },
    { studentId: 'S004', studentName: 'David Miller', vaccine: 'Varicella', dose: '1st Dose', date: '2022-11-01', status: 'Verified' },
    { studentId: 'S005', studentName: 'Eve Davis', vaccine: 'MMR', dose: '2nd Dose', date: '2023-09-01', status: 'Verified' },
];

export default function VaccinationLogsPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Vaccination Logs</CardTitle>
                    <CardDescription>Track and verify student vaccination records.</CardDescription>
                </div>
                 <div className="flex gap-2">
                     <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Bulk Upload
                    </Button>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        New Record
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by student or vaccine..." className="pl-8" />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Vaccine
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Vaccine</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem>MMR</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Hepatitis B</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Tetanus</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student</TableHead>
                            <TableHead>Vaccine</TableHead>
                            <TableHead>Dose</TableHead>
                            <TableHead>Date Administered</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {vaccinationRecords.map((record) => (
                            <TableRow key={record.studentId + record.vaccine}>
                                <TableCell>
                                    <p className="font-medium">{record.studentName}</p>
                                    <p className="text-xs text-muted-foreground">{record.studentId}</p>
                                </TableCell>
                                <TableCell>{record.vaccine}</TableCell>
                                <TableCell>{record.dose}</TableCell>
                                <TableCell>{record.date}</TableCell>
                                <TableCell>
                                    <Badge variant={record.status === 'Verified' ? 'default' : 'secondary'}>
                                        {record.status === 'Verified' ? <ShieldCheck className="mr-1 h-3 w-3" /> : <ShieldX className="mr-1 h-3 w-3" />}
                                        {record.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">View</Button>
                                    {record.status === 'Pending' && <Button variant="ghost" size="sm" className="text-green-500">Verify</Button>}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}