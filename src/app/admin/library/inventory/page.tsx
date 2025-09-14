
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, PlusCircle, Upload, ListFilter } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

const books = [
    { id: 'ISBN-978-3-16-148410-0', title: 'The Laws of Physics', author: 'Dr. Evelyn Reed', subject: 'Science', quantity: 15, available: 10, status: 'Available' },
    { id: 'ISBN-978-0-7432-7356-5', title: 'A Brief History of Time', author: 'Stephen Hawking', subject: 'Science', quantity: 5, available: 1, status: 'Low Stock' },
    { id: 'ISBN-978-0-14-118264-8', title: '1984', author: 'George Orwell', subject: 'English', quantity: 20, available: 20, status: 'Available' },
    { id: 'ISBN-978-0-321-76572-3', title: 'Calculus: A Complete Course', author: 'Robert A. Adams', subject: 'Math', quantity: 12, available: 0, status: 'Out of Stock' },
    { id: 'ISBN-978-1-4000-7914-8', title: 'The Diary of a Young Girl', author: 'Anne Frank', subject: 'History', quantity: 18, available: 15, status: 'Available' },
];

export default function InventoryPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row items-start justify-between">
                <div>
                    <CardTitle>Library Inventory & Catalog</CardTitle>
                    <CardDescription>Manage all books and resources available in the library.</CardDescription>
                </div>
                 <div className="flex gap-2">
                    <Button variant="outline">
                        <Upload className="mr-2 h-4 w-4" />
                        Bulk Import
                    </Button>
                    <Button>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New Book
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center mb-4">
                    <div className="relative w-full max-w-sm">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search by title, author, or ISBN..." className="pl-8" />
                    </div>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline">
                                <ListFilter className="mr-2 h-4 w-4" />
                                Filter by Subject
                            </Button>
                        </DropdownMenuTrigger>
                         <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Subjects</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuCheckboxItem>Science</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>English</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>Math</DropdownMenuCheckboxItem>
                            <DropdownMenuCheckboxItem>History</DropdownMenuCheckboxItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ISBN / ID</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead>Author</TableHead>
                            <TableHead>Subject</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Available</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {books.map((book) => (
                            <TableRow key={book.id}>
                                <TableCell className="font-mono text-xs">{book.id}</TableCell>
                                <TableCell className="font-medium">{book.title}</TableCell>
                                <TableCell>{book.author}</TableCell>
                                <TableCell>
                                    <Badge variant="secondary">{book.subject}</Badge>
                                </TableCell>
                                <TableCell>{book.quantity}</TableCell>
                                <TableCell>{book.available}</TableCell>
                                <TableCell>
                                    <Badge variant={book.status === 'Available' ? 'default' : book.status === 'Low Stock' ? 'secondary' : 'destructive'} className={book.status === 'Low Stock' ? 'bg-yellow-500/20 text-yellow-600' : ''}>
                                        {book.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm">Edit</Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}