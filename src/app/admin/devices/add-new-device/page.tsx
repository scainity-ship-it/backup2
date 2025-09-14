
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { ArrowLeft, ArrowRight, Check, Loader2, Wifi, Rss, Fingerprint } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const deviceTypes = [
    { value: 'attendance_scanner', label: 'Attendance Scanner (RFID/Biometric)', icon: Fingerprint },
    { value: 'classroom_control', label: 'IoT Classroom Controller', icon: Rss },
    { value: 'smart_lock', label: 'Smart Lock', icon: Rss },
    { value: 'cctv_camera', label: 'CCTV Camera', icon: Rss },
    { value: 'other', label: 'Other Wi-Fi Device', icon: Wifi },
];

export default function AddNewDevicePage() {
    const [step, setStep] = useState(1);
    const [isScanning, setIsScanning] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);
    const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

    const startScan = () => {
        setIsScanning(true);
        setScanProgress(0);
        setSelectedDevice(null);

        const interval = setInterval(() => {
            setScanProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsScanning(false);
                    return 100;
                }
                return prev + 10;
            });
        }, 300);
    };
    
    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Add a New Device</CardTitle>
                <CardDescription>Follow these steps to connect a new smart device to the network.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center mb-8">
                    <div className="flex items-center w-full max-w-md">
                        <div className="flex flex-col items-center text-center">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>1</div>
                            <p className="mt-1 text-xs">Select Type</p>
                        </div>
                        <div className={`flex-1 h-1 transition-colors mx-2 ${step >= 2 ? 'bg-primary' : 'bg-muted'}`}></div>
                         <div className="flex flex-col items-center text-center">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>2</div>
                            <p className="mt-1 text-xs">Discover</p>
                        </div>
                         <div className={`flex-1 h-1 transition-colors mx-2 ${step >= 3 ? 'bg-primary' : 'bg-muted'}`}></div>
                         <div className="flex flex-col items-center text-center">
                            <div className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>3</div>
                            <p className="mt-1 text-xs">Configure</p>
                        </div>
                    </div>
                </div>

                {step === 1 && (
                    <div className="space-y-4 animate-in fade-in">
                        <Label>What type of device are you adding?</Label>
                        <div className="grid sm:grid-cols-2 gap-4">
                            {deviceTypes.map(type => (
                                <Card key={type.value} className="p-4 flex items-center gap-4 cursor-pointer hover:bg-muted/50">
                                    <type.icon className="h-8 w-8 text-primary"/>
                                    <span>{type.label}</span>
                                </Card>
                            ))}
                        </div>
                    </div>
                )}
                 {step === 2 && (
                    <div className="text-center space-y-4 animate-in fade-in">
                        <h3 className="text-lg font-semibold">Discovering Devices</h3>
                        <p className="text-muted-foreground">Please ensure your device is powered on and in pairing mode. Then, start the scan.</p>
                        <Button onClick={startScan} disabled={isScanning}>
                            {isScanning && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                            {isScanning ? 'Scanning...' : 'Scan for New Devices'}
                        </Button>

                        {isScanning && <Progress value={scanProgress} className="w-full mt-4" />}

                        {scanProgress === 100 && !isScanning && (
                            <div className="text-left space-y-2 pt-4">
                                <h4 className="font-semibold">Found 1 Device:</h4>
                                 <div 
                                    className={`p-3 border rounded-md cursor-pointer ${selectedDevice === 'ATTN-New' ? 'border-primary bg-muted' : ''}`}
                                    onClick={() => setSelectedDevice('ATTN-New')}
                                >
                                    <p className="font-medium">SCAIAPP Attendance Scanner</p>
                                    <p className="text-sm text-muted-foreground">MAC: 34:AE:5A:F1:C8:01</p>
                                </div>
                            </div>
                        )}
                    </div>
                )}
                {step === 3 && (
                    <div className="space-y-4 animate-in fade-in">
                        <h3 className="text-lg font-semibold">Configure Device</h3>
                        <Alert>
                            <Wifi className="h-4 w-4" />
                            <AlertTitle>Device Selected: SCAIAPP Attendance Scanner</AlertTitle>
                            <AlertDescription>Please provide a name and location for this device.</AlertDescription>
                        </Alert>
                         <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <Label htmlFor="device-name">Device Name</Label>
                                <Input id="device-name" placeholder="e.g., Main Entrance Scanner" />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="device-location">Location</Label>
                                <Input id="device-location" placeholder="e.g., Building A, 1st Floor" />
                            </div>
                        </div>
                    </div>
                )}
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(s => s - 1)} disabled={step === 1}>
                    <ArrowLeft className="mr-2 h-4 w-4"/> Back
                </Button>
                 {step < 3 && (
                    <Button onClick={() => setStep(s => s + 1)} disabled={(step === 2 && !selectedDevice)}>
                        Next <ArrowRight className="ml-2 h-4 w-4"/>
                    </Button>
                 )}
                 {step === 3 && (
                     <Button>
                        <Check className="mr-2 h-4 w-4"/> Finish & Add Device
                    </Button>
                 )}
            </CardFooter>
        </Card>
    );
}