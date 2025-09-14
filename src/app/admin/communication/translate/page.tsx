
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Wand, Languages, Copy, Volume2, ArrowRightLeft } from "lucide-react";
import { useState } from "react";

export default function TranslatePage() {
    const [sourceLang, setSourceLang] = useState('en');
    const [targetLang, setTargetLang] = useState('es');

    const swapLanguages = () => {
        const temp = sourceLang;
        setSourceLang(targetLang);
        setTargetLang(temp);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Auto-Translate</CardTitle>
                <CardDescription>Translate announcements and messages into multiple languages instantly.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4 items-center">
                    <div className="flex items-center gap-2">
                         <Select value={sourceLang} onValueChange={setSourceLang}>
                            <SelectTrigger>
                                <SelectValue placeholder="Source Language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="es">Spanish</SelectItem>
                                <SelectItem value="fr">French</SelectItem>
                                <SelectItem value="de">German</SelectItem>
                                <SelectItem value="hi">Hindi</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="ghost" size="icon" onClick={swapLanguages}>
                            <ArrowRightLeft className="h-4 w-4" />
                        </Button>
                         <Select value={targetLang} onValueChange={setTargetLang}>
                            <SelectTrigger>
                                <SelectValue placeholder="Target Language" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="en">English</SelectItem>
                                <SelectItem value="es">Spanish</SelectItem>
                                <SelectItem value="fr">French</SelectItem>
                                <SelectItem value="de">German</SelectItem>
                                <SelectItem value="hi">Hindi</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex justify-end">
                        <Button>
                            <Languages className="mr-2 h-4 w-4"/> Translate
                        </Button>
                    </div>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="source-text">Source Text</Label>
                        <Textarea id="source-text" placeholder="Enter text to translate..." rows={8} />
                    </div>
                    <div className="space-y-2">
                         <Label htmlFor="translated-text">Translated Text</Label>
                        <div className="relative">
                            <Textarea id="translated-text" placeholder="Translation will appear here..." rows={8} readOnly className="bg-muted" />
                            <div className="absolute bottom-2 right-2 flex gap-1">
                                <Button variant="ghost" size="icon"><Volume2 className="h-4 w-4"/></Button>
                                <Button variant="ghost" size="icon"><Copy className="h-4 w-4"/></Button>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// Added a Label component definition here as it might not be in scope otherwise
const Label = ({ htmlFor, children, className }: { htmlFor: string, children: React.ReactNode, className?: string }) => (
    <label htmlFor={htmlFor} className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${className}`}>
        {children}
    </label>
);