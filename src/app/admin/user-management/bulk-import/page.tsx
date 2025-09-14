
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Download, Loader2, History, CheckCircle, XCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from '@/components/ui/badge';

const recentImports = [
    { id: 'IMPORT-001', fileName: 'new_students_sept.csv', date: '2024-08-15', status: 'Success', records: 25 },
    { id: 'IMPORT-002', fileName: 'staff_update.xlsx', date: '2024-08-14', status: 'Failed', records: 10 },
    { id: 'IMPORT-003', fileName: 'grade_8_list.csv', date: '2024-08-12', status: 'Success', records: 52 },
];

export default function BulkImportPage() {
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);
    const { toast } = useToast();

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const selectedFile = event.target.files[0];
            if (selectedFile.type === "text/csv" || selectedFile.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet") {
                setFile(selectedFile);
            } else {
                toast({
                    variant: "destructive",
                    title: "Invalid File Type",
                    description: "Please upload a CSV or Excel file.",
                });
            }
        }
    };

    const handleUpload = () => {
        if (!file) return;

        setIsUploading(true);
        setUploadProgress(0);

        // Simulate upload progress
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    toast({
                        title: "Upload Complete",
                        description: `${file.name} has been imported successfully.`,
                    });
                    setFile(null);
                    return 100;
                }
                return prev + 20;
            });
        }, 500);
    };

    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle>Bulk User Import</CardTitle>
                    <CardDescription>
                        Import multiple users at once by uploading a CSV or Excel file.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="p-6 border-2 border-dashed rounded-lg text-center space-y-4">
                        <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileChange}
                            accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                        />
                        {file ? (
                            <div className="flex flex-col items-center gap-2">
                                 <FileText className="h-12 w-12 text-primary" />
                                 <p className="font-semibold">{file.name}</p>
                                 <p className="text-sm text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                                <Upload className="h-12 w-12" />
                                <p>Drag & drop your file here or</p>
                                <Button variant="outline" onClick={() => document.getElementById('file-upload')?.click()}>
                                    Browse File
                                </Button>
                            </div>
                        )}
                    </div>

                    {isUploading && (
                        <div className="space-y-2">
                            <p className="text-sm font-medium">Uploading...</p>
                            <Progress value={uploadProgress} />
                        </div>
                    )}

                    <div className="flex justify-between items-center">
                         <Button variant="link" asChild>
                            <a href="/templates/user_import_template.csv" download>
                               <Download className="mr-2 h-4 w-4"/> Download Template
                            </a>
                        </Button>
                        <Button onClick={handleUpload} disabled={!file || isUploading}>
                            {isUploading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isUploading ? "Importing..." : "Import Users"}
                        </Button>
                    </div>
                </CardContent>
            </Card>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Imports</CardTitle>
                        <CardDescription>History of your bulk imports.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>File</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentImports.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <p className="font-medium truncate">{item.fileName}</p>
                                            <p className="text-xs text-muted-foreground">{item.date} - {item.records} records</p>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={item.status === 'Success' ? 'default' : 'destructive'}>
                                                {item.status === 'Success' ? <CheckCircle className="mr-1 h-3 w-3"/> : <XCircle className="mr-1 h-3 w-3"/>}
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}