
"use client";

import { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, PlusCircle, Edit, Trash2, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/hooks/use-auth-store';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot, query, where } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { AddUserDialog } from '@/components/add-user-dialog';

const editUserSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    role: z.enum(["student", "staff", "admin"]),
    classId: z.string().optional(),
    status: z.enum(["Active", "Inactive"]),
    newPassword: z.string().min(8, "Password must be at least 8 characters long.").optional().or(z.literal('')),
});

type EditUserFormData = z.infer<typeof editUserSchema>;

interface User {
    id: string;
    customId: string;
    name: string;
    role: 'student' | 'staff' | 'admin';
    status: 'Active' | 'Inactive';
    email: string;
    avatar: string;
    classId?: string;
}

interface ClassData {
    id: string;
    name: string;
}


export default function UserManagementPage() {
  const { schoolId } = useAuthStore();
  const { toast } = useToast();
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);

  useEffect(() => {
    if (!schoolId) return;
    setIsLoading(true);
    const usersRef = collection(db, `Schools/${schoolId}/Users`);
    
    const q = query(usersRef, where("name", "!=", null));
    const unsubscribe = onSnapshot(q, (snapshot) => {
        const fetchedUsers = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as User));
        setUsers(fetchedUsers.filter(u => u.name)); // Filter out placeholders
        setIsLoading(false);
    }, (error) => {
        console.error("Error fetching users:", error);
        toast({ variant: "destructive", title: "Failed to fetch users." });
        setIsLoading(false);
    });

    return () => unsubscribe();
  }, [schoolId, toast]);

  const filteredUsers = (role: string) =>
    users.filter(user =>
        (user.role?.toLowerCase() === role) &&
        (user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
         user.customId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
         user.email?.toLowerCase().includes(searchTerm.toLowerCase()))
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Management</CardTitle>
        <CardDescription>
          Add, edit, or remove users from the system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="students">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="students">Students</TabsTrigger>
              <TabsTrigger value="staff">Staff</TabsTrigger>
              <TabsTrigger value="admins">Admins</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2">
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search users..."
                        className="pl-8"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <AddUserDialog />
            </div>
          </div>
          <TabsContent value="students">
             <UserTable users={filteredUsers('student')} isLoading={isLoading} />
          </TabsContent>
          <TabsContent value="staff">
             <UserTable users={filteredUsers('staff')} isLoading={isLoading} />
          </TabsContent>
          <TabsContent value="admins">
            <UserTable users={filteredUsers('admin')} isLoading={isLoading} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}

function UserTable({ users, isLoading }: { users: User[], isLoading: boolean }) {
    const { schoolId } = useAuthStore();
    const { toast } = useToast();
    const [isEditUserOpen, setIsEditUserOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [classes, setClasses] = useState<ClassData[]>([]);

    const editUserForm = useForm<EditUserFormData>({
        resolver: zodResolver(editUserSchema),
    });
    
    useEffect(() => {
        if (!schoolId) return;
        const classesRef = query(collection(db, `Schools/${schoolId}/Classes`), where("name", "!=", ""));
        const unsubscribe = onSnapshot(classesRef, (snapshot) => {
            setClasses(snapshot.docs.map(doc => ({ id: doc.id, name: doc.data().name })));
        });
        return () => unsubscribe();
    }, [schoolId]);


    const handleEditClick = (user: User) => {
        setSelectedUser(user);
        editUserForm.reset({
            name: user.name,
            email: user.email,
            role: user.role.toLowerCase() as 'student' | 'staff' | 'admin',
            status: user.status || 'Active',
            classId: user.classId || '',
            newPassword: "",
        });
        setIsEditUserOpen(true);
    };

    const onEditUserSubmit = async (data: EditUserFormData) => {
        if (!schoolId || !selectedUser) return;
        const { newPassword, ...userData } = data;
        const updateData: any = userData;
        if(newPassword) {
            updateData.password = newPassword;
        }

        try {
            const userDocRef = doc(db, `Schools/${schoolId}/Users`, selectedUser.id);
            await setDoc(userDocRef, updateData, { merge: true });
            toast({ title: "User updated successfully!" });
            setIsEditUserOpen(false);
        } catch (error) {
            console.error("Error updating user:", error);
            toast({ variant: "destructive", title: "Failed to update user." });
        }
    };
    
    const handleDeleteUser = async (userId: string) => {
        if (!schoolId) return;
        try {
            await deleteDoc(doc(db, `Schools/${schoolId}/Users`, userId));
            toast({ title: "User deleted successfully." });
        } catch (error) {
            console.error("Error deleting user:", error);
            toast({ variant: "destructive", title: "Failed to delete user." });
        }
    }

    if (isLoading) {
        return (
            <div className="space-y-2">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="flex items-center space-x-4 p-4">
                        <Skeleton className="h-10 w-10 rounded-full" />
                        <div className="space-y-2 flex-1">
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                        </div>
                        <Skeleton className="h-8 w-20" />
                    </div>
                ))}
            </div>
        );
    }

    return (
        <>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>User ID</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Avatar>
                            <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="user avatar" />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{user.name}</span>
                    </div>
                </TableCell>
                <TableCell>{user.customId}</TableCell>
                <TableCell>
                  <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                    {user.status || 'Active'}
                  </Badge>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEditClick(user)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <AlertDialog>
                      <AlertDialogTrigger asChild>
                           <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                            </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                          <AlertDialogHeader>
                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                              <AlertDialogDescription>This action cannot be undone. This will permanently delete the user account for {user.name}.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction onClick={() => handleDeleteUser(user.id)}>Delete</AlertDialogAction>
                          </AlertDialogFooter>
                      </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        <Dialog open={isEditUserOpen} onOpenChange={setIsEditUserOpen}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit User: {selectedUser?.name}</DialogTitle>
                    <DialogDescription>
                        Update user details below. Leave password field blank to keep it unchanged.
                    </DialogDescription>
                </DialogHeader>
                <Form {...editUserForm}>
                    <form onSubmit={editUserForm.handleSubmit(onEditUserSubmit)} className="space-y-4">
                        <FormField control={editUserForm.control} name="name" render={({ field }) => ( <FormItem> <FormLabel>Full Name</FormLabel> <FormControl> <Input {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField control={editUserForm.control} name="email" render={({ field }) => ( <FormItem> <FormLabel>Email</FormLabel> <FormControl> <Input type="email" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <FormField
                          control={editUserForm.control}
                          name="role"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Role</FormLabel>
                               <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                      <SelectValue placeholder="Select a role" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="student">Student</SelectItem>
                                  <SelectItem value="staff">Staff</SelectItem>
                                  <SelectItem value="admin">Admin</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        {editUserForm.watch('role') === 'student' && (
                             <FormField
                              control={editUserForm.control}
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
                        )}
                        <FormField
                          control={editUserForm.control}
                          name="status"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Status</FormLabel>
                               <Select onValueChange={field.onChange} defaultValue={field.value}>
                                 <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select a status" />
                                  </SelectTrigger>
                                 </FormControl>
                                <SelectContent>
                                  <SelectItem value="Active">Active</SelectItem>
                                  <SelectItem value="Inactive">Inactive</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField control={editUserForm.control} name="newPassword" render={({ field }) => ( <FormItem> <FormLabel>New Password (Optional)</FormLabel> <FormControl> <Input type="password" placeholder="Enter new password to reset" {...field} /> </FormControl> <FormMessage /> </FormItem> )}/>
                        <DialogFooter>
                            <DialogClose asChild>
                                <Button type="button" variant="secondary" onClick={() => editUserForm.reset()} disabled={editUserForm.formState.isSubmitting}>Cancel</Button>
                            </DialogClose>
                            <Button type="submit" disabled={editUserForm.formState.isSubmitting}>
                                {editUserForm.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
        </>
    );
}

    