
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useAuthStore } from "@/hooks/use-auth-store";
import { db } from "@/lib/firebase";
import { collection, query, where, onSnapshot, doc, writeBatch } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { Fingerprint, UserPlus, Link, AlertTriangle } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface Scan {
    id: string;
    cardId: string;
    timestamp: any;
    mode: 'A' | 'R';
    status: 'unprocessed' | 'processed' | 'unassigned';
}

interface User {
    id: string;
    name: string;
    customId: string;
    rfidCardId?: string;
}

export default function RfidManagerPage() {
    const { schoolId } = useAuthStore();
    const { toast } = useToast();
    const [registrationScans, setRegistrationScans] = useState<Scan[]>([]);
    const [unassignedScans, setUnassignedScans] = useState<Scan[]>([]);
    const [usersWithoutCard, setUsersWithoutCard] = useState<User[]>([]);
    const [isLoadingScans, setIsLoadingScans] = useState(true);
    const [isLoadingUsers, setIsLoadingUsers] = useState(true);
    const [selectedUser, setSelectedUser] = useState<{ [scanId: string]: string }>({});

    // Effect for fetching unprocessed REGISTRATION scans
    useEffect(() => {
        if (!schoolId) return;
        setIsLoadingScans(true);
        const scansQuery = query(
            collection(db, `Schools/${schoolId}/AttendanceScans`), 
            where("mode", "==", "R"),
            where("status", "==", "unprocessed")
        );
        const unsubscribe = onSnapshot(scansQuery, (snapshot) => {
            const fetchedScans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Scan));
            setRegistrationScans(fetchedScans);
            setIsLoadingScans(false);
        }, (error) => {
            console.error("Error fetching registration scans:", error);
            toast({ variant: 'destructive', title: 'Failed to load registration scans.' });
            setIsLoadingScans(false);
        });
        return () => unsubscribe();
    }, [schoolId, toast]);

    // Effect for fetching UNASSIGNED attendance scans
     useEffect(() => {
        if (!schoolId) return;
        const scansQuery = query(
            collection(db, `Schools/${schoolId}/AttendanceScans`), 
            where("mode", "==", "A"),
            where("status", "==", "unassigned")
        );
        const unsubscribe = onSnapshot(scansQuery, (snapshot) => {
            const fetchedScans = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Scan));
            setUnassignedScans(fetchedScans);
        }, (error) => {
            console.error("Error fetching unassigned scans:", error);
            toast({ variant: 'destructive', title: 'Failed to load unassigned scans.' });
        });
        return () => unsubscribe();
    }, [schoolId, toast]);

    // Effect for fetching users WITHOUT an RFID card
    useEffect(() => {
        if (!schoolId) return;
        setIsLoadingUsers(true);
        const usersQuery = query(
            collection(db, `Schools/${schoolId}/Users`), 
            where("rfidCardId", "==", "")
        );
        const unsubscribe = onSnapshot(usersQuery, (snapshot) => {
            const fetchedUsers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
            setUsersWithoutCard(fetchedUsers);
            setIsLoadingUsers(false);
        }, (error) => {
            console.error("Error fetching users:", error);
            toast({ variant: 'destructive', title: 'Failed to load user data.' });
            setIsLoadingUsers(false);
        });
        return () => unsubscribe();
    }, [schoolId, toast]);

    const handleAssignCard = async (scan: Scan) => {
        const userId = selectedUser[scan.id];
        if (!userId || !schoolId) {
            toast({ variant: 'destructive', title: 'Please select a user.' });
            return;
        }

        const userRef = doc(db, `Schools/${schoolId}/Users`, userId);
        const scanRef = doc(db, `Schools/${schoolId}/AttendanceScans`, scan.id);

        const batch = writeBatch(db);
        batch.update(userRef, { rfidCardId: scan.cardId });
        batch.update(scanRef, { status: 'processed' });
        
        try {
            await batch.commit();
            toast({ title: `Card assigned to user successfully!` });
            setSelectedUser(prev => {
                const newState = { ...prev };
                delete newState[scan.id];
                return newState;
            });
        } catch (error) {
            console.error("Error assigning card:", error);
            toast({ variant: 'destructive', title: 'Failed to assign card.' });
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Fingerprint /> RFID Scan Manager</CardTitle>
                <CardDescription>Assign new RFID cards to users and monitor unassigned attendance scans.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="registrations">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="registrations">
                            <UserPlus className="mr-2 h-4 w-4" /> New Card Registrations
                            {registrationScans.length > 0 && <Badge className="ml-2">{registrationScans.length}</Badge>}
                        </TabsTrigger>
                        <TabsTrigger value="unassigned">
                             <AlertTriangle className="mr-2 h-4 w-4" /> Unassigned Scans
                             {unassignedScans.length > 0 && <Badge variant="destructive" className="ml-2">{unassignedScans.length}</Badge>}
                        </TabsTrigger>
                    </TabsList>
                    <TabsContent value="registrations" className="mt-4">
                        <RegistrationTable 
                            scans={registrationScans} 
                            users={usersWithoutCard} 
                            isLoading={isLoadingScans || isLoadingUsers}
                            selectedUser={selectedUser}
                            setSelectedUser={setSelectedUser}
                            onAssign={handleAssignCard}
                        />
                    </TabsContent>
                     <TabsContent value="unassigned" className="mt-4">
                        <UnassignedScansTable scans={unassignedScans} isLoading={isLoadingScans} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function RegistrationTable({ scans, users, isLoading, selectedUser, setSelectedUser, onAssign }: any) {
    if (isLoading) {
        return <Skeleton className="h-48 w-full" />;
    }
     if (scans.length === 0) {
        return <p className="text-center text-muted-foreground py-8">No new registration scans found.</p>;
    }
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>RFID Card ID</TableHead>
                    <TableHead>Scan Time</TableHead>
                    <TableHead>Assign to User</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {scans.map((scan: Scan) => (
                    <TableRow key={scan.id}>
                        <TableCell className="font-mono">{scan.cardId}</TableCell>
                        <TableCell>{scan.timestamp?.toDate().toLocaleString()}</TableCell>
                        <TableCell>
                             <Select onValueChange={(value) => setSelectedUser({ ...selectedUser, [scan.id]: value })}>
                                <SelectTrigger className="w-[250px]">
                                    <SelectValue placeholder="Select a user to assign..." />
                                </SelectTrigger>
                                <SelectContent>
                                    {users.map((user: User) => (
                                        <SelectItem key={user.id} value={user.id}>{user.name} ({user.customId})</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </TableCell>
                        <TableCell className="text-right">
                            <Button onClick={() => onAssign(scan)} disabled={!selectedUser[scan.id]}>
                                <Link className="mr-2 h-4 w-4" /> Assign Card
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

function UnassignedScansTable({ scans, isLoading }: { scans: Scan[], isLoading: boolean }) {
     if (isLoading) {
        return <Skeleton className="h-48 w-full" />;
    }
    if (scans.length === 0) {
        return <p className="text-center text-muted-foreground py-8">No unassigned attendance scans found.</p>;
    }
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>RFID Card ID</TableHead>
                    <TableHead>Scan Time</TableHead>
                    <TableHead>Reason</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {scans.map((scan: Scan) => (
                    <TableRow key={scan.id} className="bg-yellow-500/10">
                        <TableCell className="font-mono">{scan.cardId}</TableCell>
                        <TableCell>{scan.timestamp?.toDate().toLocaleString()}</TableCell>
                        <TableCell className="text-yellow-600">Card not registered to any user.</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

    