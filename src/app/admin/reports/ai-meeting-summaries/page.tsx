
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Wand, FileAudio, Download, Copy, History } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const sampleSummary = `**Meeting Summary: Grade 8 Curriculum Planning (2024-07-28)**

**Attendees:** Mr. Smith (Principal), Ms. Davis (HoD Science), Mr. Williams (HoD Math)

**Key Discussion Points:**
- **Science Syllabus:** Ms. Davis proposed integrating more practical lab sessions. All agreed.
- **Math Curriculum:** Mr. Williams highlighted the need for more focus on foundational algebra.
- **Interdisciplinary Project:** A joint Science and Math project was proposed for Term 2.

**Action Items:**
1.  **Ms. Davis:** Finalize the new lab schedule by 2024-08-05.
2.  **Mr. Williams:** Prepare supplementary algebra worksheets by 2024-08-10.
3.  **All:** Brainstorm project ideas and present in the next meeting.

**Next Meeting:** 2024-08-12 at 10:00 AM.`;

export default function AiMeetingSummariesPage() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Wand className="text-primary"/> AI Meeting Summarizer</CardTitle>
                        <CardDescription>Upload a meeting recording or paste a transcript to get a concise summary with action items.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-4 border-2 border-dashed rounded-lg text-center space-y-2">
                            <FileAudio className="h-10 w-10 mx-auto text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">Drag & drop audio/video file or</p>
                            <Button variant="outline">Browse File</Button>
                        </div>
                         <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-card px-2 text-muted-foreground">
                                Or
                                </span>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="transcript" className="text-sm font-medium">Paste Transcript</label>
                            <Textarea id="transcript" placeholder="Paste the meeting transcript here..." rows={8} className="mt-1"/>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <Button className="w-full">
                            <Wand className="mr-2 h-4 w-4" />
                            Generate Summary
                        </Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Generated Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="prose prose-sm dark:prose-invert max-w-none space-y-4">
                        <div dangerouslySetInnerHTML={{ __html: sampleSummary.replace(/\n/g, '<br />').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                    </CardContent>
                     <CardFooter className="flex gap-2">
                         <Button variant="outline" className="w-full"><Copy className="mr-2 h-4 w-4"/>Copy</Button>
                        <Button variant="outline" className="w-full"><Download className="mr-2 h-4 w-4"/>Download</Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}