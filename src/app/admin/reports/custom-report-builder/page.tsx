
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { FileCog, FileDown, PlusCircle, Trash2, Filter, GripVertical } from "lucide-react";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import React, { useState } from "react";

const allAvailableFields = [
    { id: 'student_name', name: 'Student Name' },
    { id: 'class', name: 'Class' },
    { id: 'attendance_percentage', name: 'Attendance %' },
    { id: 'average_score', name: 'Average Score' },
    { id: 'fee_status', name: 'Fee Status' },
    { id: 'dob', name: 'Date of Birth' },
    { id: 'parent_name', name: 'Parent Name' },
    { id: 'contact_no', name: 'Contact No.'},
    { id: 'enrollment_date', name: 'Enrollment Date'},
    { id: 'gender', name: 'Gender'},
];

function SortableItem(props: { id: string, name: string, onRemove: (id: string) => void }) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: props.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} className="flex items-center justify-between p-3 bg-muted border rounded-md touch-none">
            <div className="flex items-center gap-2">
                 <Button variant="ghost" size="icon" className="h-8 w-8 cursor-grab" {...attributes} {...listeners}>
                    <GripVertical className="h-5 w-5 text-muted-foreground"/>
                 </Button>
                <span className="font-medium">{props.name}</span>
            </div>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => props.onRemove(props.id)}>
                <Trash2 className="h-4 w-4 text-destructive"/>
            </Button>
        </div>
    );
}

export default function CustomReportBuilderPage() {
    const [fields, setFields] = useState(allAvailableFields.slice(0, 5));
    const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;
        if (over && active.id !== over.id) {
            setFields((items) => {
                const oldIndex = items.findIndex(item => item.id === active.id);
                const newIndex = items.findIndex(item => item.id === over.id);
                return arrayMove(items, oldIndex, newIndex);
            });
        }
    }

    const addField = (fieldId: string) => {
        const fieldToAdd = allAvailableFields.find(f => f.id === fieldId);
        if (fieldToAdd && !fields.some(f => f.id === fieldId)) {
            setFields(prev => [...prev, fieldToAdd]);
        }
    }

    const removeField = (id: string) => {
        setFields(prev => prev.filter(f => f.id !== id));
    }

    const availableFieldsToAdd = allAvailableFields.filter(f => !fields.some(ff => ff.id === f.id));

    return (
        <Card className="max-w-4xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><FileCog /> Custom Report Builder</CardTitle>
                <CardDescription>Build your own reports by selecting and ordering the data fields you need.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <Label>Data Source</Label>
                        <Select defaultValue="students">
                            <SelectTrigger>
                                <SelectValue placeholder="Select data source" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="students">Student Data</SelectItem>
                                <SelectItem value="staff">Staff Data</SelectItem>
                                <SelectItem value="finance">Financial Data</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-1">
                        <Label>Add Field to Report</Label>
                         <Select onValueChange={(val) => addField(val)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a field to add..." />
                            </SelectTrigger>
                            <SelectContent>
                                {availableFieldsToAdd.map(f => (
                                    <SelectItem key={f.id} value={f.id}>{f.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div>
                    <Label className="mb-2 block">Report Fields (Drag to reorder)</Label>
                    <div className="space-y-2 p-4 border rounded-lg bg-background">
                         <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                            <SortableContext items={fields.map(f => f.id)} strategy={verticalListSortingStrategy}>
                                {fields.map(field => <SortableItem key={field.id} id={field.id} name={field.name} onRemove={removeField} />)}
                            </SortableContext>
                        </DndContext>
                    </div>
                </div>
                 <div>
                    <Button variant="outline"><Filter className="mr-2 h-4 w-4"/> Add Filters</Button>
                </div>


            </CardContent>
            <CardFooter>
                 <Button className="w-full">
                    <FileDown className="mr-2 h-4 w-4" />
                    Generate & Download Report
                </Button>
            </CardFooter>
        </Card>
    );
}