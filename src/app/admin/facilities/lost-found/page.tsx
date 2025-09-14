
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Search, Package, PackageCheck } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";

const items = [
    { id: 'LF001', item: 'Blue Water Bottle', dateFound: '2024-07-28', location: 'Playground', status: 'Available' },
    { id: 'LF002', item: 'Math Textbook', dateFound: '2024-07-27', location: 'Library', status: 'Claimed' },
    { id: 'LF003', item: 'Red Scarf', dateFound: '2024-07-26', location: 'Cafeteria', status: 'Available' },
    { id: 'LF004', item: 'Apple AirPods', dateFound: '2024-07-25', location: 'Gym', status: 'Claimed' },
    { id: 'LF005', item: 'Set of Keys', dateFound: '2024-07-29', location: 'Main Gate', status: 'Available' },
];

export default function LostFoundPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Lost & Found Center</CardTitle>
                    <CardDescription>Manage lost and found items on campus.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Found Item
                </Button>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="available">
                    <div className="flex justify-between items-center mb-4">
                        <TabsList>
                            <TabsTrigger value="available">Available Items</TabsTrigger>
                            <TabsTrigger value="claimed">Claimed Items</TabsTrigger>
                        </TabsList>
                         <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="Search items..." className="pl-8" />
                        </div>
                    </div>
                    <TabsContent value="available">
                        <ItemTable items={items.filter(i => i.status === 'Available')} />
                    </TabsContent>
                    <TabsContent value="claimed">
                        <ItemTable items={items.filter(i => i.status === 'Claimed')} />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function ItemTable({ items }: { items: any[] }) {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Item ID</TableHead>
                    <TableHead>Item Description</TableHead>
                    <TableHead>Date Found</TableHead>
                    <TableHead>Location Found</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {items.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell className="font-mono">{item.id}</TableCell>
                        <TableCell className="font-medium">{item.item}</TableCell>
                        <TableCell>{item.dateFound}</TableCell>
                        <TableCell>{item.location}</TableCell>
                        <TableCell>
                             <Badge variant={item.status === 'Available' ? 'default' : 'secondary'} className={item.status === 'Available' ? 'bg-yellow-100 text-yellow-800' : ''}>
                                {item.status === 'Available' ? <Package className="mr-1 h-3 w-3" /> : <PackageCheck className="mr-1 h-3 w-3" />}
                                {item.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           {item.status === 'Available' && <Button variant="outline" size="sm">Mark as Claimed</Button>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    )
}