
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PlusCircle, Utensils, Trash2, Edit, CircleDollarSign } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const menuItems = [
    { id: 'VEG01', name: 'Veg Thali', category: 'Lunch', price: 5.00, available: true },
    { id: 'NVG01', name: 'Chicken Curry', category: 'Lunch', price: 7.50, available: true },
    { id: 'SNK01', name: 'Samosa', category: 'Snacks', price: 1.00, available: false },
    { id: 'DRK01', name: 'Lemonade', category: 'Drinks', price: 1.50, available: true },
    { id: 'BRK01', name: 'Dosa', category: 'Breakfast', price: 3.00, available: true },
];

const orders = [
    { id: 'ORD551', student: 'Alice (S001)', items: 'Veg Thali x1', total: 5.00, status: 'Completed' },
    { id: 'ORD552', student: 'Bob (S002)', items: 'Chicken Curry x1, Lemonade x1', total: 9.00, status: 'Preparing' },
    { id: 'ORD553', student: 'Charlie (S003)', items: 'Dosa x2', total: 6.00, status: 'New' },
];

export default function CafeteriaManagementPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle>Cafeteria Management</CardTitle>
                    <CardDescription>Manage daily menus, track orders, and handle payments.</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="orders">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="orders">Live Orders</TabsTrigger>
                        <TabsTrigger value="menu">Menu Management</TabsTrigger>
                    </TabsList>
                    <TabsContent value="orders" className="mt-4">
                        <LiveOrders />
                    </TabsContent>
                    <TabsContent value="menu" className="mt-4">
                        <MenuManagement />
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}

function LiveOrders() {
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {orders.map(order => (
                    <TableRow key={order.id}>
                        <TableCell className="font-mono">{order.id}</TableCell>
                        <TableCell>{order.student}</TableCell>
                        <TableCell>{order.items}</TableCell>
                        <TableCell>${order.total.toFixed(2)}</TableCell>
                        <TableCell>{order.status}</TableCell>
                        <TableCell className="text-right">
                           {order.status === 'New' && <Button size="sm">Accept</Button>}
                           {order.status === 'Preparing' && <Button size="sm">Mark as Ready</Button>}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

function MenuManagement() {
    return (
        <div>
            <div className="flex justify-end mb-4">
                <Button><PlusCircle className="mr-2 h-4 w-4"/>Add Menu Item</Button>
            </div>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Available</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {menuItems.map(item => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell>${item.price.toFixed(2)}</TableCell>
                            <TableCell>{item.available ? 'Yes' : 'No'}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon"><Edit className="h-4 w-4"/></Button>
                                <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}