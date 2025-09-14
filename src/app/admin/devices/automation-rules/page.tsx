
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Edit, Trash2, Bot, Calendar, Clock, ToggleLeft, ArrowRight } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const rules = [
    {
        name: 'Morning Power On',
        trigger: 'Time: 7:30 AM (Weekdays)',
        action: 'Activate Scene: "School Day Start"',
        enabled: true,
    },
    {
        name: 'Evening Power Off',
        trigger: 'Time: 5:00 PM (Weekdays)',
        action: 'Activate Scene: "School Day End"',
        enabled: true,
    },
    {
        name: 'Lab Ventilation',
        trigger: 'If: Science Lab Occupied',
        action: 'Then: Turn on Lab Ventilation',
        enabled: true,
    },
    {
        name: 'Holiday Shutdown',
        trigger: 'If: Calendar event "Holiday"',
        action: 'Activate Scene: "Emergency Shutdown"',
        enabled: false,
    },
];

export default function AutomationRulesPage() {
    return (
        <Card>
            <CardHeader className="flex flex-row justify-between items-start">
                <div>
                    <CardTitle className="flex items-center gap-2"><Bot /> Automation & Rules</CardTitle>
                    <CardDescription>Create rules to automate device actions based on time, events, or sensor data.</CardDescription>
                </div>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Create New Rule
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Rule Name</TableHead>
                            <TableHead>Trigger (If...)</TableHead>
                            <TableHead>Action (Then...)</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {rules.map((rule) => (
                            <TableRow key={rule.name}>
                                <TableCell className="font-semibold">{rule.name}</TableCell>
                                <TableCell>
                                     <div className="flex items-center gap-2 text-sm">
                                        <ToggleLeft className="h-4 w-4 text-primary" />
                                        <span>{rule.trigger}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                     <div className="flex items-center gap-2 text-sm">
                                        <ArrowRight className="h-4 w-4 text-muted-foreground" />
                                        <span>{rule.action}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <Switch checked={rule.enabled} />
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                                    <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
