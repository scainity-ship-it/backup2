
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Send, User, Users, AtSign } from "lucide-react";

const conversations = [
    { name: 'Grade 8 Parents', lastMessage: 'Reminder: PTM tomorrow at 10 AM.', time: '2h', unread: 2, avatar: 'https://placehold.co/40x40.png' },
    { name: 'All Staff', lastMessage: 'Please submit your leave requests...', time: '5h', unread: 0, avatar: 'https://placehold.co/40x40.png' },
    { name: 'John Doe (Parent)', lastMessage: 'Can I get an update on Alice\'s progress?', time: '1d', unread: 1, avatar: 'https://placehold.co/40x40.png' },
    { name: 'Science Teachers', lastMessage: 'The new equipment has arrived.', time: '2d', unread: 0, avatar: 'https://placehold.co/40x40.png' },
];

const messages = [
    { sender: 'them', text: 'Good morning! This is a reminder that the Parent-Teacher meeting is scheduled for tomorrow at 10 AM in the main auditorium.' },
    { sender: 'you', text: 'Thank you for the reminder.' },
    { sender: 'them', text: 'You are welcome. Please confirm your attendance.' },
];

export default function MessagingPage() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 h-[calc(100vh-8rem)]">
            <Card className="md:col-span-1 lg:col-span-1 flex flex-col">
                <CardHeader className="p-4">
                     <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search or start new chat" className="pl-8" />
                    </div>
                </CardHeader>
                <ScrollArea className="flex-grow">
                    <div className="space-y-1 p-4 pt-0">
                    {conversations.map((convo, index) => (
                        <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
                            <Avatar>
                                <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint="user avatar" />
                                <AvatarFallback>{convo.name.substring(0,2)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 overflow-hidden">
                                <p className="font-semibold truncate">{convo.name}</p>
                                <p className="text-xs text-muted-foreground truncate">{convo.lastMessage}</p>
                            </div>
                            <div className="text-xs text-muted-foreground text-right">
                                <p>{convo.time}</p>
                                {convo.unread > 0 && <div className="mt-1 bg-primary text-primary-foreground rounded-full h-5 w-5 flex items-center justify-center text-xs">{convo.unread}</div>}
                            </div>
                        </div>
                    ))}
                    </div>
                </ScrollArea>
            </Card>

            <Card className="md:col-span-2 lg:col-span-3 flex flex-col">
                <CardHeader className="flex flex-row items-center gap-3 p-4 border-b">
                     <Avatar>
                        <AvatarImage src="https://placehold.co/40x40.png" alt="Grade 8 Parents" data-ai-hint="user group" />
                        <AvatarFallback>G8</AvatarFallback>
                    </Avatar>
                     <div>
                        <CardTitle className="text-base">Grade 8 Parents</CardTitle>
                        <CardDescription className="flex items-center gap-1 text-xs">
                            <Users className="h-3 w-3" /> 45 Members
                        </CardDescription>
                    </div>
                </CardHeader>
                <ScrollArea className="flex-grow p-4">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                             <div key={index} className={`flex items-end gap-2 ${msg.sender === 'you' ? 'justify-end' : 'justify-start'}`}>
                                {msg.sender === 'them' && <Avatar className="h-8 w-8"><AvatarFallback><User className="h-4 w-4"/></AvatarFallback></Avatar>}
                                <div className={`max-w-[70%] rounded-lg px-3 py-2 ${msg.sender === 'you' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
                 <CardFooter className="p-4 border-t">
                    <div className="relative w-full">
                        <Input placeholder="Type a message... use @ to mention" className="pr-10"/>
                         <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                            <Send className="h-4 w-4"/>
                        </Button>
                    </div>
                </CardFooter>
            </Card>
        </div>
    );
}