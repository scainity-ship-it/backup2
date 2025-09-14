
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Siren, Send, Mail, MessageSquareText, History } from "lucide-react";
import { Badge } from '@/components/ui/badge';

const pastAlerts = [
    { id: 1, title: 'Fire Drill Announcement', audience: 'All', date: '2024-07-15', channels: ['Push', 'SMS'] },
    { id: 2, title: 'Campus Lockdown Drill', audience: 'All', date: '2024-06-20', channels: ['Email', 'Push', 'SMS'] },
    { id: 3, title: 'Weather Warning: Heavy Rain', audience: 'Parents, Staff', date: '2024-05-10', channels: ['Email', 'Push'] },
];

export default function EmergencyAlertsPage() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-destructive"><Siren /> Send Emergency Alert</CardTitle>
                        <CardDescription>Compose and immediately dispatch a critical alert to selected user groups.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-1">
                            <Label htmlFor="title">Alert Title</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a pre-defined alert template" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="lockdown">Campus Lockdown</SelectItem>
                                    <SelectItem value="evacuation">Evacuation Required</SelectItem>
                                    <SelectItem value="weather">Severe Weather Warning</SelectItem>
                                    <SelectItem value="medical">Medical Emergency</SelectItem>
                                    <SelectItem value="custom">Custom Alert</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-1">
                            <Label htmlFor="message">Message</Label>
                            <Textarea id="message" placeholder="Type your critical alert message here..." rows={6} />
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
                                        <SelectItem value="students-staff">All Students & Staff</SelectItem>
                                        <SelectItem value="staff">All Staff</SelectItem>
                                        <SelectItem value="parents">All Parents</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label>Channels (All channels selected for emergencies)</Label>
                                <div className="flex items-center space-x-4 p-2 border rounded-md bg-muted">
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="push" checked disabled />
                                        <Label htmlFor="push" className="flex items-center gap-1"><Send className="h-4 w-4" /> Push</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="email" checked disabled/>
                                        <Label htmlFor="email" className="flex items-center gap-1"><Mail className="h-4 w-4" /> Email</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Checkbox id="sms" checked disabled/>
                                        <Label htmlFor="sms" className="flex items-center gap-1"><MessageSquareText className="h-4 w-4" /> SMS</Label>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end items-center pt-4">
                            <Button variant="destructive" className="w-full md:w-auto">
                                <Siren className="mr-2 h-4 w-4 animate-ping"/>
                                Send Alert Now
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><History /> Past Alerts</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {pastAlerts.map(item => (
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