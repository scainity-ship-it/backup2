
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Award, Fingerprint, PlusCircle, CheckCircle, Search, Link as LinkIcon, Download } from "lucide-react";
import Image from 'next/image';

export default function BlockchainCertificatesPage() {
    return (
        <div className="grid lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Award /> Issue Verifiable Certificate</CardTitle>
                    <CardDescription>Issue tamper-proof digital certificates secured on the blockchain.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label>Select Student</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Search and select a student..." /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="S001">Alice Johnson (S001)</SelectItem>
                                <SelectItem value="S002">Bob Williams (S002)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <Label>Certificate Type</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="e.g., Diploma, Transcript, Award" /></SelectTrigger>
                             <SelectContent>
                                <SelectItem value="diploma">Diploma</SelectItem>
                                <SelectItem value="transcript">Official Transcript</SelectItem>
                                <SelectItem value="award">Certificate of Achievement</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <Label>Issue Date</Label>
                        <Input type="date" defaultValue={new Date().toISOString().substring(0, 10)} />
                    </div>
                     <div className="space-y-1">
                        <Label>Certificate Details (Optional)</Label>
                        <Input placeholder="e.g., Valedictorian, First Place in Science Fair" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Issue & Record on Blockchain
                    </Button>
                </CardFooter>
            </Card>

             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Fingerprint /> Verify Certificate</CardTitle>
                    <CardDescription>Verify the authenticity of a digital certificate using its unique ID.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label>Certificate ID or Verification URL</Label>
                        <Input placeholder="Enter the unique ID or URL" />
                    </div>
                    <Button className="w-full">
                        <Search className="mr-2 h-4 w-4" />
                        Verify Authenticity
                    </Button>
                     <div className="pt-4 space-y-4">
                        <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-2 border-green-500 bg-green-500/10">
                            <CheckCircle className="h-10 w-10 mx-auto text-green-500" />
                            <h4 className="font-bold text-lg">Certificate Verified!</h4>
                            <div className="text-sm text-left space-y-1 text-green-800 dark:text-green-300">
                                <p><strong>Recipient:</strong> Alice Johnson</p>
                                <p><strong>Type:</strong> Diploma</p>
                                <p><strong>Issued By:</strong> Springfield High</p>
                                <p><strong>Date:</strong> 2024-05-25</p>
                                <p><strong>Transaction ID:</strong> 0x123...abc</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                             <Button variant="outline" className="w-full"><LinkIcon className="mr-2 h-4 w-4" /> Copy Link</Button>
                            <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4" /> Download</Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

const Label = ({ children, ...props }: React.ComponentProps<"label">) => (
    <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" {...props}>
        {children}
    </label>
);