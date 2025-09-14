
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, CheckCircle, XCircle, Trash2 } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const pendingImages = [
    { id: 1, src: 'https://placehold.co/600x400.png', alt: 'Students in a lab', uploader: 'Mr. Smith', event: 'Science Fair 2024', dataAiHint: 'students lab' },
    { id: 2, src: 'https://placehold.co/600x400.png', alt: 'Students running a race', uploader: 'Ms. Jones', event: 'Sports Day 2024', dataAiHint: 'students race' },
    { id: 3, src: 'https://placehold.co/600x400.png', alt: 'Students receiving awards', uploader: 'Principal', event: 'Annual Day 2024', dataAiHint: 'students awards' },
];

const publishedImages = [
    { id: 4, src: 'https://placehold.co/600x400.png', alt: 'School concert', event: 'Annual Day 2024', dataAiHint: 'school concert' },
    { id: 5, src: 'https://placehold.co/600x400.png', alt: 'Winning football team', event: 'Sports Day 2024', dataAiHint: 'football team' },
    { id: 6, src: 'https://placehold.co/600x400.png', alt: 'Planting trees', event: 'Environment Day 2024', dataAiHint: 'planting trees' },
    { id: 7, src: 'https://placehold.co/600x400.png', alt: 'Art exhibition', event: 'Art Festival 2024', dataAiHint: 'art exhibition' },
];

export default function GalleryManagerPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Event & Gallery Manager</CardTitle>
                        <CardDescription>Upload, approve, and publish event photos to the public gallery.</CardDescription>
                    </div>
                    <Button>
                        <Upload className="mr-2 h-4 w-4" />
                        Upload Photos
                    </Button>
                </CardHeader>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Pending Approval</CardTitle>
                    <CardDescription>These photos are awaiting review before being published.</CardDescription>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {pendingImages.map(image => (
                        <Card key={image.id}>
                            <Image src={image.src} alt={image.alt} width={600} height={400} className="rounded-t-lg" data-ai-hint={image.dataAiHint} />
                            <CardContent className="p-4 text-sm">
                                <p><strong>Event:</strong> {image.event}</p>
                                <p className="text-muted-foreground"><strong>Uploader:</strong> {image.uploader}</p>
                            </CardContent>
                             <CardFooter className="flex justify-end gap-2">
                                <Button variant="outline" size="icon" className="text-destructive"><XCircle className="h-4 w-4"/></Button>
                                <Button variant="outline" size="icon" className="text-green-500"><CheckCircle className="h-4 w-4"/></Button>
                            </CardFooter>
                        </Card>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Published Gallery</CardTitle>
                     <CardDescription>These photos are visible to all users.</CardDescription>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {publishedImages.map(image => (
                         <Card key={image.id} className="relative group">
                            <Image src={image.src} alt={image.alt} width={600} height={400} className="rounded-lg" data-ai-hint={image.dataAiHint} />
                            <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent rounded-b-lg">
                                <p className="text-white text-sm font-semibold">{image.event}</p>
                            </div>
                             <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="destructive" size="icon" className="h-8 w-8"><Trash2 className="h-4 w-4"/></Button>
                            </div>
                        </Card>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}