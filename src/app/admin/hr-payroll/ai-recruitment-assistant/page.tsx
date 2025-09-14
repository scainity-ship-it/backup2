
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Wand, Upload, FileText, Check, Percent } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const candidates = [
    { name: 'Alice Walker', role: 'Science Teacher', match: 92, status: 'Interviewing', avatar: 'https://placehold.co/40x40.png' },
    { name: 'Bob Johnson', role: 'Math Teacher', match: 85, status: 'Shortlisted', avatar: 'https://placehold.co/40x40.png' },
    { name: 'Charlie Green', role: 'Science Teacher', match: 78, status: 'New', avatar: 'https://placehold.co/40x40.png' },
];

export default function AiRecruitmentAssistantPage() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Recruitment Assistant</CardTitle>
                        <CardDescription>Analyze resumes and job descriptions to find the best candidates.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label htmlFor="job-desc" className="text-sm font-medium">Job Description</label>
                            <Textarea id="job-desc" placeholder="Paste the job description here..." rows={5}/>
                        </div>
                        <div>
                            <label htmlFor="resume-upload" className="text-sm font-medium">Upload Resumes</label>
                             <div className="p-4 mt-1 border-2 border-dashed rounded-lg text-center space-y-2">
                                <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                                <p className="text-sm text-muted-foreground">Drag & drop resume files (PDF, DOCX) here or</p>
                                <Button variant="outline">Browse Files</Button>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">
                            <Wand className="mr-2 h-4 w-4" />
                            Analyze & Match Candidates
                        </Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Top Candidates</CardTitle>
                        <CardDescription>For: Science Teacher</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {candidates.map(candidate => (
                             <div key={candidate.name} className="flex items-center gap-4 p-3 border rounded-md">
                                <Avatar>
                                    <AvatarImage src={candidate.avatar} alt={candidate.name} data-ai-hint="candidate avatar" />
                                    <AvatarFallback>{candidate.name.substring(0,1)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                    <p className="font-semibold">{candidate.name}</p>
                                    <div className="flex items-center gap-2">
                                        <div className="w-24">
                                            <Progress value={candidate.match} className="h-2"/>
                                        </div>
                                        <span className="text-xs font-mono text-muted-foreground">{candidate.match}% Match</span>
                                    </div>
                                </div>
                                 <Badge variant={candidate.status === 'Interviewing' ? 'default' : 'secondary'}>{candidate.status}</Badge>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}