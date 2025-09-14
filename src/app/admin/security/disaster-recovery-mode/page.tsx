
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Shield, CheckCircle, Database, Clock } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

export default function DisasterRecoveryModePage() {
    return (
        <div className="space-y-6">
            <Card className="border-destructive">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-destructive"><AlertTriangle /> Disaster Recovery Mode</CardTitle>
                    <CardDescription>Activate this mode in case of a critical system failure or emergency to switch to a backup instance and ensure continuity.</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                    <p className="font-semibold text-lg">Current System Status: <span className="text-green-500 flex items-center justify-center gap-2"><CheckCircle/> Normal Operations</span></p>
                    <p className="text-muted-foreground">Activating this mode will put the primary system into maintenance and redirect all traffic to a read-only backup. This action should only be taken in a real emergency.</p>
                </CardContent>
                <CardFooter>
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button variant="destructive" className="w-full">
                                <AlertTriangle className="mr-2 h-4 w-4" />
                                Activate Disaster Recovery Mode
                            </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This is a critical action that will switch the entire platform to a backup instance. Users may experience a brief interruption. Only proceed if you are facing a genuine system-wide emergency.
                            </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction>Yes, Activate Emergency Mode</AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Backup Status</CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-6">
                     <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                        <Database className="h-8 w-8 text-primary mt-1"/>
                        <div>
                            <h4 className="font-semibold">Database Backup</h4>
                            <p className="text-sm text-muted-foreground">Last successful backup:</p>
                            <p className="text-sm font-medium flex items-center gap-1"><Clock className="h-4 w-4"/> Today at 02:00 AM</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
                        <Shield className="h-8 w-8 text-primary mt-1"/>
                        <div>
                            <h4 className="font-semibold">Backup Instance Health</h4>
                            <p className="text-sm text-muted-foreground">Status of the standby server:</p>
                            <p className="text-sm font-medium flex items-center gap-1 text-green-500"><CheckCircle className="h-4 w-4"/> Healthy & In-Sync</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}