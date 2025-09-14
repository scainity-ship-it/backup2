
"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format, startOfDay } from "date-fns";
import { useAuthStore } from "@/hooks/use-auth-store";
import { db } from "@/lib/firebase";
import { collection, doc, getDocs, onSnapshot, query, where, setDoc, getDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from "@/components/ui/skeleton";

type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'Half Day';
const ALL_STATUSES: AttendanceStatus[] = ['Present', 'Absent', 'Late', 'Half Day'];

interface Student {
  id: string;
  name: string;
  customId: string;
  status: AttendanceStatus;
}

interface ClassData {
  id: string;
  name: string;
}

export default function DailyAttendancePage() {
    const { schoolId } = useAuthStore();
    const { toast } = useToast();
    const [date, setDate] = React.useState<Date>(new Date());
    const [classes, setClasses] = React.useState<ClassData[]>([]);
    const [selectedClass, setSelectedClass] = React.useState<string | null>(null);
    const [students, setStudents] = React.useState<Student[]>([]);
    const [isLoading, setIsLoading] = React.useState(true);
    const [isSaving, setIsSaving] = React.useState(false);

    // Fetch classes
    React.useEffect(() => {
        if (!schoolId) return;
        const classesRef = query(collection(db, `Schools/${schoolId}/Classes`), where("name", "!=", ""));
        const unsubscribe = onSnapshot(classesRef, (snapshot) => {
            const fetchedClasses = snapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name })).filter(c => c.name);
            setClasses(fetchedClasses);
            if (fetchedClasses.length > 0 && !selectedClass) {
                setSelectedClass(fetchedClasses[0].id);
            } else if (fetchedClasses.length === 0) {
                setIsLoading(false);
            }
        }, (error) => {
            console.error("Error fetching classes:", error);
            toast({ variant: 'destructive', title: "Failed to load classes." });
            setIsLoading(false);
        });
        return () => unsubscribe();
    }, [schoolId, selectedClass, toast]);
    
    // Fetch students and their attendance
    React.useEffect(() => {
        if (!schoolId || !selectedClass || !date) {
            setStudents([]);
            setIsLoading(selectedClass ? true : false); // Only load if a class is selected
            return;
        }

        setIsLoading(true);
        const fetchAttendance = async () => {
            try {
                // Fetch students of the selected class
                const usersRef = collection(db, `Schools/${schoolId}/Users`);
                const studentQuery = query(usersRef, where("role", "==", "student"), where("classId", "==", selectedClass));
                const studentSnapshot = await getDocs(studentQuery);
                const classStudents = studentSnapshot.docs.map(doc => ({ id: doc.id, customId: doc.data().customId, name: doc.data().name, status: 'Absent' as AttendanceStatus }));

                // Fetch attendance record for the selected date
                const dateKey = format(startOfDay(date), "yyyy-MM-dd");
                const attendanceDocRef = doc(db, `Schools/${schoolId}/Attendance`, dateKey);
                const attendanceDoc = await getDoc(attendanceDocRef);

                if (attendanceDoc.exists()) {
                    const attendanceData = attendanceDoc.data();
                    classStudents.forEach(student => {
                        if (attendanceData[student.id]) {
                            student.status = attendanceData[student.id];
                        }
                    });
                }
                setStudents(classStudents);
            } catch (error) {
                console.error("Error fetching attendance data:", error);
                toast({ variant: 'destructive', title: "Failed to load data" });
            } finally {
                setIsLoading(false);
            }
        };

        fetchAttendance();
    }, [schoolId, selectedClass, date, toast]);

    const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
        setStudents(prevStudents => 
            prevStudents.map(student => 
                student.id === studentId ? { ...student, status } : student
            )
        );
    };

    const handleMarkAll = (status: AttendanceStatus) => {
        setStudents(prevStudents => prevStudents.map(student => ({ ...student, status })));
    };

    const handleSaveChanges = async () => {
        if (!schoolId || !date) return;
        setIsSaving(true);
        try {
            const dateKey = format(startOfDay(date), "yyyy-MM-dd");
            const attendanceDocRef = doc(db, `Schools/${schoolId}/Attendance`, dateKey);
            
            const payload: { [studentId: string]: AttendanceStatus } = {};
            students.forEach(student => {
                payload[student.id] = student.status;
            });
            
            await setDoc(attendanceDocRef, payload, { merge: true });

            toast({ title: "Success", description: `Attendance for ${format(date, "PPP")} has been saved.` });
        } catch (error) {
            console.error("Error saving attendance:", error);
            toast({ variant: 'destructive', title: "Save Failed", description: "Could not save attendance data." });
        } finally {
            setIsSaving(false);
        }
    };


    return (
        <Card>
            <CardHeader>
                <CardTitle>Daily/Monthly Attendance</CardTitle>
                <CardDescription>View and manage daily attendance for students.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                        <Select onValueChange={setSelectedClass} value={selectedClass || ''} disabled={classes.length === 0}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Select Class" />
                            </SelectTrigger>
                            <SelectContent>
                                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant={"outline"}
                                    className={cn("w-[240px] justify-start text-left font-normal", !date && "text-muted-foreground")}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                     <div className="flex items-center gap-2">
                        <Button variant="outline" onClick={() => handleMarkAll('Present')}>Mark All Present</Button>
                        <Button variant="outline" onClick={() => handleMarkAll('Absent')}>Mark All Absent</Button>
                    </div>
                </div>

                 {isLoading ? (
                    <div className="space-y-2">
                        {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}
                    </div>
                ) : (
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Student ID</TableHead>
                            <TableHead>Student Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {students.length > 0 ? students.map((student) => (
                            <TableRow key={student.id}>
                                <TableCell className="font-medium">{student.customId}</TableCell>
                                <TableCell>{student.name}</TableCell>
                                <TableCell>
                                    <Badge variant={
                                        student.status === 'Present' ? 'default' :
                                        student.status === 'Absent' ? 'destructive' :
                                        'secondary'
                                    }>
                                        {student.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Select value={student.status} onValueChange={(value: AttendanceStatus) => handleStatusChange(student.id, value)}>
                                        <SelectTrigger className="w-[120px] h-8">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {ALL_STATUSES.map(status => (
                                                <SelectItem key={status} value={status}>{status}</SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                            </TableRow>
                        )) : (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center h-24">No students found for this class.</TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
                )}
                 {students.length > 0 && (
                    <div className="flex justify-end mt-4">
                        <Button onClick={handleSaveChanges} disabled={isSaving}>
                            {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                            Save Changes
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}

    