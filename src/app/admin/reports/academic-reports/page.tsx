
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FileDown, GraduationCap, BookOpen, Star, BarChart } from "lucide-react";

export default function AcademicReportsPage() {
    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle>Academic Report Generator</CardTitle>
                <CardDescription>Create customized academic performance reports for students, classes, or subjects.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                 <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <Label>Report Type</Label>
                        <Select defaultValue="class-performance">
                            <SelectTrigger>
                                <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student-progress">Student Progress Report</SelectItem>
                                <SelectItem value="class-performance">Class Performance Summary</SelectItem>
                                <SelectItem value="subject-analysis">Subject-wise Analysis</SelectItem>
                                <SelectItem value="exam-results">Exam Results Compilation</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-1">
                        <Label>Academic Term</Label>
                         <Select defaultValue="term2-2024">
                            <SelectTrigger>
                                <SelectValue placeholder="Select a term" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="term1-2024">Term 1 - 2024</SelectItem>
                                <SelectItem value="term2-2024">Term 2 - 2024</SelectItem>
                                <SelectItem value="full-year-2024">Full Year - 2024</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label>Select Class/Student</Label>
                         <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="Select class, section, or individual student" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Students</SelectItem>
                                <SelectItem value="g8">Grade 8</SelectItem>
                                <SelectItem value="S001">Alice Johnson (S001)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <Label>Select Subject</Label>
                         <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="All Subjects" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Subjects</SelectItem>
                                <SelectItem value="math">Mathematics</SelectItem>
                                <SelectItem value="science">Science</SelectItem>
                                <SelectItem value="history">History</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="space-y-2">
                    <Label>Data Points to Include</Label>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2">
                         <div className="flex items-center space-x-2">
                            <Checkbox id="avg-score" defaultChecked />
                            <Label htmlFor="avg-score">Average Scores</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="grade-dist" defaultChecked />
                            <Label htmlFor="grade-dist">Grade Distribution</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="comparison" />
                            <Label htmlFor="comparison">Comparison to Class Average</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="teacher-comm" />
                            <Label htmlFor="teacher-comm">Teacher Comments</Label>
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