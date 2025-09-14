
"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Bell, Send, Mail, MessageSquareText, Pin, History } from "lucide-react";
import { Badge } from '@/components/ui/badge';

const pastAnnouncements = [
    { id: 1, title: 'Parent-Teacher Meeting Schedule', audience: 'Parents, Staff', date: '2024-07-25', channels: ['Email', 'Push'] },
    { id: 2, title: 'School Closed for Holiday', audience: 'All', date: '2024-07-20', channels: ['Email', 'Push', 'SMS'] },
    { id: 3, title: 'Science Fair Submissions Due', audience: 'Students (Grade 9-12)', date: '2024-07-18', channels: ['Push'] },
];

export default function AnnouncementsPage() {

    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Bell /> Create New Announcement</CardTitle>
                        <CardDescription>Compose and send announcements to different user groups.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="title">Title</Label>
                            <Input id="title" placeholder="e.g., Annual Sports Day" />
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="Type your announcement here..." rows={6} />
                        </div>
                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label>Audience</Label>
                                <Select>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select target audience" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="all">All Users</SelectItem>
                                        <SelectItem value="students">All Students</SelectItem>
                                        <SelectItem value="staff">All Staff</SelectItem>
                                        <SelectItem value="parents">All Parents</SelectItem>
                                        <SelectItem value="custom">Custom (e.g., Grade 8 Parents)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label>Channels</Label>
                                <div className="flex items-center space-x-4 p-2 border rounded-md">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="push" />
                                        <Label htmlFor="push" className="flex items-center gap-1"><Send className="h-4 w-4" /> Push</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="email" />
                                        <Label htmlFor="email" className="flex items-center gap-1"><Mail className="h-4 w-4" /> Email</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="sms" />
                                        <Label htmlFor="sms" className="flex items-center gap-1"><MessageSquareText className="h-4 w-4" /> SMS</Label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center pt-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="pin" />
                                <Label htmlFor="pin" className="flex items-center gap-1"><Pin className="h-4 w-4" /> Pin to dashboard</Label>
                            </div>
                            <Button>
                                <Send className="mr-2 h-4 w-4"/>
                                Send Announcement
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><History /> Past Announcements</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {pastAnnouncements.map(item => (
                            <div key={item.id} className="p-3 border rounded-md bg-muted/50">
                                <h4 className="font-semibold">{item.title}</h4>
                                <p className="text-sm text-muted-foreground">{item.audience} - {item.date}</p>
                                <div className="flex gap-2 mt-2">
                                    {item.channels.map(channel => (
                                        <Badge key={channel} variant="secondary">{channel}</Badge>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}