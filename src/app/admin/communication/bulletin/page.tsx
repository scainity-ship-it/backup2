
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, ThumbsUp, MessageSquare, User, Clock } from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";

const posts = [
    {
        id: 1,
        author: 'Mr. Davis (Science Teacher)',
        avatar: 'https://placehold.co/40x40.png',
        time: '2 hours ago',
        content: "A reminder that the Science Fair project proposals are due this Friday! Looking forward to seeing all the innovative ideas. Here's a photo from last year's winning project to get you inspired!",
        image: 'https://placehold.co/600x400.png',
        likes: 15,
        comments: 3,
    },
    {
        id: 2,
        author: 'Admin Office',
        avatar: 'https://placehold.co/40x40.png',
        time: '1 day ago',
        content: "Please note that the library will be closed this Saturday for maintenance. We apologize for any inconvenience.",
        image: null,
        likes: 5,
        comments: 1,
    }
];


export default function BulletinBoardPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>New Post</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Textarea placeholder="What's on your mind?" rows={3} />
                    <div className="flex justify-between">
                        <Button variant="outline">Add Image</Button>
                        <Button>Post to Bulletin</Button>
                    </div>
                </CardContent>
            </Card>

            <div className="space-y-6">
                {posts.map(post => (
                    <Card key={post.id}>
                        <CardHeader className="flex flex-row gap-3">
                            <Avatar>
                                <AvatarImage src={post.avatar} alt={post.author} data-ai-hint="user avatar" />
                                <AvatarFallback>{post.author.substring(0,2)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base">{post.author}</CardTitle>
                                <CardDescription className="flex items-center gap-1 text-xs">
                                    <Clock className="h-3 w-3" /> {post.time}
                                </CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="mb-4">{post.content}</p>
                            {post.image && (
                                <div className="mb-4">
                                     <Image src={post.image} alt="Post image" width={600} height={400} className="rounded-md border" data-ai-hint="science fair" />
                                </div>
                            )}
                             <div className="flex justify-start gap-4 text-muted-foreground">
                                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                    <ThumbsUp className="h-4 w-4" /> {post.likes}
                                </Button>
                                <Button variant="ghost" size="sm" className="flex items-center gap-2">
                                    <MessageSquare className="h-4 w-4" /> {post.comments}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}