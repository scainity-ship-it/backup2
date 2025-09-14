
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Wand, BookHeart, ThumbsUp } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

const recommendedBooks = [
    { title: 'Project Hail Mary', author: 'Andy Weir', genre: 'Science Fiction', reason: 'Interest in "The Martian"', cover: 'https://placehold.co/150x220.png', dataAiHint: 'book cover' },
    { title: 'Sapiens: A Brief History of Humankind', author: 'Yuval Noah Harari', genre: 'Non-Fiction', reason: 'Interest in History', cover: 'https://placehold.co/150x220.png', dataAiHint: 'book cover' },
    { title: 'The Song of Achilles', author: 'Madeline Miller', genre: 'Historical Fiction', reason: 'Interest in "Circe"', cover: 'https://placehold.co/150x220.png', dataAiHint: 'book cover' },
    { title: 'Klara and the Sun', author: 'Kazuo Ishiguro', genre: 'Literary Fiction', reason: 'Interest in AI & Philosophy', cover: 'https://placehold.co/150x220.png', dataAiHint: 'book cover' },
];

export default function AiRecommendationsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Book Recommendations</CardTitle>
                    <CardDescription>Get personalized book recommendations for any student based on their reading history and interests.</CardDescription>
                </CardHeader>
                <CardContent className="flex gap-2">
                   <Input placeholder="Enter Student ID or Name..." className="max-w-xs"/>
                   <Button>
                       <Wand className="mr-2 h-4 w-4" />
                       Generate Recommendations
                   </Button>
                </CardContent>
            </Card>

            <Card>
                 <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BookHeart/> Recommendations for Alice Johnson (S001)</CardTitle>
                    <CardDescription>Based on recent checkouts of Science Fiction and History books.</CardDescription>
                </CardHeader>
                 <CardContent>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {recommendedBooks.map((book, index) => (
                             <Card key={index} className="overflow-hidden">
                                <div className="flex justify-center p-4">
                                     <Image src={book.cover} alt={book.title} width={150} height={220} className="rounded-md shadow-lg" data-ai-hint={book.dataAiHint} />
                                </div>
                                <CardContent className="text-center space-y-2">
                                    <h3 className="font-semibold">{book.title}</h3>
                                    <p className="text-sm text-muted-foreground">{book.author}</p>
                                    <Badge variant="secondary">{book.genre}</Badge>
                                    <p className="text-xs text-muted-foreground pt-2 italic">"{book.reason}"</p>
                                </CardContent>
                                <div className="p-2 flex justify-center">
                                    <Button variant="ghost" size="sm"><ThumbsUp className="mr-2 h-4 w-4" /> Recommend</Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}