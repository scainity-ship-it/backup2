
"use client";

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2, Loader2, MoreVertical } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useAuthStore } from '@/hooks/use-auth-store';
import { db } from '@/lib/firebase';
import { collection, doc, addDoc, onSnapshot, deleteDoc, updateDoc, query, orderBy, getDocs, where } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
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
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Zod Schemas
const addClassSchema = z.object({
  className: z.string().min(1, "Class name is required (e.g., Grade 11)"),
});

const addSectionSchema = z.object({
  classId: z.string().min(1, "You must select a class."),
  sectionName: z.string().min(1, "Section name is required (e.g., Section D)"),
  teacherId: z.string().optional(),
});

const editSectionSchema = z.object({
  sectionName: z.string().min(1, "Section name is required"),
  teacherId: z.string().optional(),
});

// Types
type ClassData = { id: string; name: string; sections: SectionData[] };
type SectionData = { id: string; name: string; teacherId?: string; teacherName?: string };
type StaffMember = { id: string; name: string };
type AddClassFormData = z.infer<typeof addClassSchema>;
type AddSectionFormData = z.infer<typeof addSectionSchema>;
type EditSectionFormData = z.infer<typeof editSectionSchema>;


export default function ClassManagementPage() {
    const { schoolId } = useAuthStore();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(true);
    const [classes, setClasses] = useState<ClassData[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);

    const [isAddClassOpen, setIsAddClassOpen] = useState(false);
    const [isAddSectionOpen, setIsAddSectionOpen] = useState(false);
    const [isEditSectionOpen, setIsEditSectionOpen] = useState(false);
    const [selectedSection, setSelectedSection] = useState<{classId: string, section: SectionData} | null>(null);

    // Form Hooks
    const addClassForm = useForm<AddClassFormData>({ resolver: zodResolver(addClassSchema) });
    const addSectionForm = useForm<AddSectionFormData>({ resolver: zodResolver(addSectionSchema) });
    const editSectionForm = useForm<EditSectionFormData>({ resolver: zodResolver(editSectionSchema) });

    // Fetch staff for dropdowns
    useEffect(() => {
        if (!schoolId) return;
        const staffQuery = query(collection(db, `Schools/${schoolId}/Users`), where('role', 'in', ['staff', 'admin']));
        const unsubscribe = onSnapshot(staffQuery, (snapshot) => {
            const staffList: StaffMember[] = snapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name }));
            setStaff(staffList);
        }, (error) => {
            console.error("Error fetching staff:", error);
            toast({ variant: "destructive", title: "Failed to load staff data." });
        });
        return () => unsubscribe();
    }, [schoolId, toast]);
    
    // Fetch classes and sections
    useEffect(() => {
        if (!schoolId) return;
        const classesRef = query(collection(db, `Schools/${schoolId}/Classes`), orderBy("name", "asc"));
        const unsubscribe = onSnapshot(classesRef, async (classSnapshot) => {
            const classPromises = classSnapshot.docs.map(async (classDoc) => {
                if (classDoc.data().placeholder) return null; // Skip placeholder
                const sectionsRef = collection(db, `Schools/${schoolId}/Classes/${classDoc.id}/Sections`);
                const sectionSnapshot = await getDocs(sectionsRef);
                const sections: SectionData[] = sectionSnapshot.docs.map(sectionDoc => {
                    const sectionData = sectionDoc.data();
                    const teacher = staff.find(s => s.id === sectionData.teacherId);
                    return { id: sectionDoc.id, name: sectionData.name, teacherId: sectionData.teacherId, teacherName: teacher?.name || "Not Assigned" };
                });
                return { id: classDoc.id, name: classDoc.data().name, sections: sections.sort((a,b) => a.name.localeCompare(b.name)) };
            });

            const resolvedClasses = (await Promise.all(classPromises)).filter(Boolean) as ClassData[];
            setClasses(resolvedClasses.sort((a,b) => a.name.localeCompare(b.name, undefined, {numeric: true})));
            setIsLoading(false);
        }, (err) => {
            console.error(err);
            toast({ variant: "destructive", title: "Failed to load class data."});
            setIsLoading(false);
        });

        return () => unsubscribe();
    }, [schoolId, staff, toast]);


    const handleAddClass = async (data: AddClassFormData) => {
        if (!schoolId) return;
        try {
            await addDoc(collection(db, `Schools/${schoolId}/Classes`), { name: data.className });
            toast({ title: "Class created successfully!" });
            setIsAddClassOpen(false);
            addClassForm.reset();
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Failed to create class" });
        }
    };
    
    const handleAddSection = async (data: AddSectionFormData) => {
        if (!schoolId) return;
        try {
            const sectionRef = collection(db, `Schools/${schoolId}/Classes/${data.classId}/Sections`);
            await addDoc(sectionRef, { name: data.sectionName, teacherId: data.teacherId || "" });
            toast({ title: "Section created successfully!" });
            setIsAddSectionOpen(false);
            addSectionForm.reset();
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Failed to create section" });
        }
    };

    const handleEditSection = async (data: EditSectionFormData) => {
        if (!schoolId || !selectedSection) return;
        try {
            const sectionRef = doc(db, `Schools/${schoolId}/Classes/${selectedSection.classId}/Sections`, selectedSection.section.id);
            await updateDoc(sectionRef, {
                name: data.sectionName,
                teacherId: data.teacherId || ""
            });
            toast({ title: "Section updated successfully!" });
            setIsEditSectionOpen(false);
            setSelectedSection(null);
        } catch (error) {
            console.error(error);
            toast({ variant: "destructive", title: "Failed to update section" });
        }
    };

    const handleDeleteSection = async (classId: string, sectionId: string) => {
         if (!schoolId) return;
        try {
            const sectionRef = doc(db, `Schools/${schoolId}/Classes/${classId}/Sections`, sectionId);
            await deleteDoc(sectionRef);
            toast({ title: "Section deleted successfully" });
        } catch(error) {
            console.error(error);
            toast({ variant: "destructive", title: "Failed to delete section" });
        }
    };

    const handleEditClick = (classId: string, section: SectionData) => {
        setSelectedSection({ classId, section });
        editSectionForm.reset({ sectionName: section.name, teacherId: section.teacherId });
        setIsEditSectionOpen(true);
    };

    return (
        <>
            <Card>
                <CardHeader className="flex flex-row justify-between items-start">
                    <div>
                        <CardTitle>Class &amp; Section Manager</CardTitle>
                        <CardDescription>Organize classes, sections, and assign teachers.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                        <Button onClick={() => setIsAddClassOpen(true)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Class
                        </Button>
                        <Button variant="outline" onClick={() => setIsAddSectionOpen(true)}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add New Section
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {isLoading ? (
                        <div className="space-y-4">
                           <Skeleton className="h-12 w-full" />
                           <Skeleton className="h-12 w-full" />
                           <Skeleton className="h-12 w-full" />
                        </div>
                    ) : (
                        <Accordion type="single" collapsible className="w-full">
                            {classes.map(cls => (
                                <AccordionItem value={cls.name} key={cls.id}>
                                    <AccordionTrigger className="text-lg font-medium">{cls.name}</AccordionTrigger>
                                    <AccordionContent>
                                        {cls.sections.length > 0 ? (
                                            <div className="grid gap-4 p-4 bg-muted/50 rounded-md">
                                                {cls.sections.map(section => (
                                                    <Card key={section.id}>
                                                        <CardHeader>
                                                            <CardTitle className="flex justify-between items-center text-base">
                                                                <span>{section.name}</span>
                                                                <DropdownMenu>
                                                                    <DropdownMenuTrigger asChild>
                                                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                                                            <MoreVertical className="h-4 w-4" />
                                                                        </Button>
                                                                    </DropdownMenuTrigger>
                                                                    <DropdownMenuContent align="end">
                                                                        <DropdownMenuItem onClick={() => handleEditClick(cls.id, section)}>
                                                                            <Edit className="mr-2 h-4 w-4"/> Edit
                                                                        </DropdownMenuItem>
                                                                         <AlertDialog>
                                                                            <AlertDialogTrigger asChild>
                                                                                 <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive">
                                                                                     <Trash2 className="mr-2 h-4 w-4"/> Delete
                                                                                 </DropdownMenuItem>
                                                                            </AlertDialogTrigger>
                                                                            <AlertDialogContent>
                                                                                <AlertDialogHeader>
                                                                                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                                                    <AlertDialogDescription>This will permanently delete the section "{section.name}". This action cannot be undone.</AlertDialogDescription>
                                                                                </AlertDialogHeader>
                                                                                <AlertDialogFooter>
                                                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                                                    <AlertDialogAction onClick={() => handleDeleteSection(cls.id, section.id)}>Delete</AlertDialogAction>
                                                                                </AlertDialogFooter>
                                                                            </AlertDialogContent>
                                                                        </AlertDialog>
                                                                    </DropdownMenuContent>
                                                                </DropdownMenu>
                                                            </CardTitle>
                                                            <CardDescription>Class Teacher: {section.teacherName}</CardDescription>
                                                        </CardHeader>
                                                    </Card>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="p-4 text-center text-muted-foreground">No sections found for this class.</p>
                                        )}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    )}
                </CardContent>
            </Card>

            {/* Add Class Dialog */}
            <Dialog open={isAddClassOpen} onOpenChange={setIsAddClassOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Class</DialogTitle>
                    </DialogHeader>
                    <Form {...addClassForm}>
                        <form onSubmit={addClassForm.handleSubmit(handleAddClass)} className="space-y-4">
                            <FormField control={addClassForm.control} name="className" render={({ field }) => ( <FormItem> <FormLabel>Class Name</FormLabel> <FormControl> <Input placeholder="e.g., Grade 11" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                            <DialogFooter>
                                <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                                <Button type="submit" disabled={addClassForm.formState.isSubmitting}>
                                    {addClassForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>} Create Class
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>

            {/* Add Section Dialog */}
            <Dialog open={isAddSectionOpen} onOpenChange={setIsAddSectionOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Section</DialogTitle>
                    </DialogHeader>
                    <Form {...addSectionForm}>
                        <form onSubmit={addSectionForm.handleSubmit(handleAddSection)} className="space-y-4">
                            <FormField
                                control={addSectionForm.control}
                                name="classId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Class</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a class" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {classes.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField control={addSectionForm.control} name="sectionName" render={({ field }) => ( <FormItem> <FormLabel>Section Name</FormLabel> <FormControl> <Input placeholder="e.g., Section D" {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                            <FormField
                                control={addSectionForm.control}
                                name="teacherId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Assign Teacher (Optional)</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Select a teacher" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {staff.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <DialogFooter>
                                <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                                <Button type="submit" disabled={addSectionForm.formState.isSubmitting}>
                                     {addSectionForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>} Create Section
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>

            {/* Edit Section Dialog */}
             <Dialog open={isEditSectionOpen} onOpenChange={setIsEditSectionOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Edit Section: {selectedSection?.section.name}</DialogTitle>
                    </DialogHeader>
                    <Form {...editSectionForm}>
                        <form onSubmit={editSectionForm.handleSubmit(handleEditSection)} className="space-y-4">
                             <FormField control={editSectionForm.control} name="sectionName" render={({ field }) => ( <FormItem> <FormLabel>Section Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )} />
                             <FormField
                                 control={editSectionForm.control}
                                 name="teacherId"
                                 render={({ field }) => (
                                     <FormItem>
                                         <FormLabel>Assign Teacher</FormLabel>
                                         <Select onValueChange={field.onChange} defaultValue={field.value}>
                                             <FormControl>
                                                 <SelectTrigger>
                                                     <SelectValue placeholder="Select a teacher" />
                                                 </SelectTrigger>
                                             </FormControl>
                                             <SelectContent>
                                                 {staff.map(s => <SelectItem key={s.id} value={s.id}>{s.name}</SelectItem>)}
                                             </SelectContent>
                                         </Select>
                                         <FormMessage />
                                     </FormItem>
                                 )}
                             />
                            <DialogFooter>
                                <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
                                <Button type="submit" disabled={editSectionForm.formState.isSubmitting}>
                                     {editSectionForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>} Save Changes
                                </Button>
                            </DialogFooter>
                        </form>
                    </Form>
                </DialogContent>
            </Dialog>
        </>
    );
}

    
