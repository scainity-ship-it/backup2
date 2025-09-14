
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Upload, GitBranch, AlertCircle, CheckCircle, Rocket } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox";

const firmwares = [
    { version: '1.2.1', type: 'Attendance Scanner', date: '2024-07-28', notes: 'Improved fingerprint recognition speed.', status: 'Stable' },
    { version: '1.2.0', type: 'Attendance Scanner', date: '2024-06-15', notes: 'Initial stable release.', status: 'Stable' },
    { version: '2.1.0', type: 'Classroom Control', date: '2024-07-20', notes: 'Added support for new projector models.', status: 'Beta' },
    { version: '2.0.1', type: 'Classroom Control', date: '2024-05-10', notes: 'Bug fixes for connectivity.', status: 'Stable' },
];

const devicesToUpdate = [
    { id: 'ATTN-03', name: 'Staff Room Scanner', currentVersion: '1.1.5', newVersion: '1.2.1', status: 'Ready to Update' },
    { id: 'CCTRL-102', name: 'Room 102 Controls', currentVersion: '2.0.1', newVersion: '2.1.0', status: 'Ready to Update' },
];

export default function OtaUpdatesPage() {
    return (
        <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                 <Card>
                    <CardHeader>
                        <CardTitle>Firmware Repository</CardTitle>
                        <CardDescription>Manage firmware versions for your custom devices.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Version</TableHead>
                                    <TableHead>Device Type</TableHead>
                                    <TableHead>Release Date</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {firmwares.map(fw => (
                                    <TableRow key={fw.version + fw.type}>
                                        <TableCell className="font-mono font-semibold flex items-center gap-2"><GitBranch className="h-4 w-4 text-muted-foreground"/> {fw.version}</TableCell>
                                        <TableCell>{fw.type}</TableCell>
                                        <TableCell>{fw.date}</TableCell>
                                        <TableCell>
                                             <Badge variant={fw.status === 'Stable' ? 'default' : 'secondary'} className={fw.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-600' : ''}>
                                                 {fw.status === 'Stable' ? <CheckCircle className="mr-1 h-3 w-3"/> : <AlertCircle className="mr-1 h-3 w-3"/>}
                                                 {fw.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Pending Updates</CardTitle>
                        <CardDescription>Select devices and deploy Over-the-Air (OTA) updates.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-12"><Checkbox/></TableHead>
                                    <TableHead>Device</TableHead>
                                    <TableHead>Current Version</TableHead>
                                    <TableHead>New Version</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {devicesToUpdate.map(dev => (
                                    <TableRow key={dev.id}>
                                        <TableCell><Checkbox/></TableCell>
                                        <TableCell className="font-medium">{dev.name}</TableCell>
                                        <TableCell className="font-mono">{dev.currentVersion}</TableCell>
                                        <TableCell className="font-mono text-green-500">{dev.newVersion}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                    <CardFooter className="justify-end">
                        <Button>
                            <Rocket className="mr-2 h-4 w-4"/>
                            Deploy Update to Selected (2)
                        </Button>
                    </CardFooter>
                </Card>
            </div>
            <div className="lg:col-span-1">
                 <Card>
                    <CardHeader>
                        <CardTitle>Upload Firmware</CardTitle>
                        <CardDescription>Add a new firmware version to the repository.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="p-6 border-2 border-dashed rounded-lg text-center space-y-2">
                            <Upload className="h-10 w-10 mx-auto text-muted-foreground" />
                            <p className="text-sm text-muted-foreground">Drag & drop .bin file or</p>
                            <Button variant="outline">Browse File</Button>
                        </div>
                        <div>
                             <label htmlFor="device-type-select" className="text-sm font-medium">Device Type</label>
                             <Select>
                                <SelectTrigger id="device-type-select">
                                    <SelectValue placeholder="Select device type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="attendance_scanner">Attendance Scanner</SelectItem>
                                    <SelectItem value="classroom_control">Classroom Control</SelectItem>
                                    <SelectItem value="smart_lock">Smart Lock</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                         <div>
                             <label htmlFor="version-input" className="text-sm font-medium">Version</label>
                            <Input id="version-input" placeholder="e.g., 1.2.2" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full">
                            <Upload className="mr-2 h-4 w-4"/>
                            Upload & Publish
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}