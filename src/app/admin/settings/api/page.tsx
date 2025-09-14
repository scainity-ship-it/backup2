
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { KeyRound, Copy, PlusCircle, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const apiKeys = [
    { name: 'Primary Integration Key', key: 'sk_live_******************1234', created: '2023-01-15' },
    { name: 'SIS Sync Key', key: 'sk_live_******************5678', created: '2023-05-20' },
];

export default function ApiSettingsPage() {
    const { toast } = useToast();

    const copyToClipboard = (key: string) => {
        navigator.clipboard.writeText(key);
        toast({ description: "API Key copied to clipboard." });
    };

    return (
        <Card className="max-w-3xl">
            <CardHeader>
                <CardTitle>API & Integrations</CardTitle>
                <CardDescription>Manage API keys for third-party integrations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Active API Keys</h3>
                    <div className="space-y-2">
                        {apiKeys.map(key => (
                            <div key={key.name} className="flex items-center justify-between p-3 border rounded-lg bg-muted/50">
                                <div className="flex items-center gap-3">
                                    <KeyRound className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">{key.name}</p>
                                        <p className="text-xs text-muted-foreground font-mono">{key.key}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                     <Button variant="ghost" size="icon" onClick={() => copyToClipboard(key.key)}>
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                     <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold mb-2">Create New API Key</h3>
                     <div className="flex gap-2">
                        <Input placeholder="Enter a name for the new key (e.g., 'Mobile App Key')" />
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Create Key
                        </Button>
                    </div>
                </div>

                 <div>
                    <h3 className="font-semibold mb-2">Webhook Endpoint</h3>
                    <p className="text-sm text-muted-foreground mb-2">
                        Use this URL to receive real-time event notifications from SCAIAPP.
                    </p>
                    <div className="flex items-center gap-2">
                        <Input readOnly value="https://api.scaiapp.com/v1/webhooks/evt_12345" className="font-mono bg-muted" />
                         <Button variant="outline" size="icon" onClick={() => copyToClipboard('https://api.scaiapp.com/v1/webhooks/evt_12345')}>
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter>
                 <p className="text-xs text-muted-foreground">
                    For more details on integrating with our platform, please see the <a href="#" className="underline">API Documentation</a>.
                 </p>
            </CardFooter>
        </Card>
    );
}