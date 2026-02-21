"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, FileText, Calendar, Users, Eye, Edit } from "lucide-react";
import { toast } from "sonner";

export default function AssignmentsPage() {
    const [assignments, setAssignments] = useState([
        { id: 1, title: "Algebra Linear Equations", class: "Grade 10-A", subject: "Mathematics", dueDate: "2024-03-20", submitted: 28, total: 32, status: "Active" },
        { id: 2, title: "Physics Lab Report: Optics", class: "Grade 10-B", subject: "Physics", dueDate: "2024-03-22", submitted: 15, total: 30, status: "Active" },
        { id: 3, title: "Shakespeare Essay", class: "Grade 9-A", subject: "English", dueDate: "2024-03-15", submitted: 30, total: 30, status: "Graded" },
    ]);

    const handleCreateAssignment = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Assignment created successfully!");
        // Logic to add assignment would go here
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Assignments & Grading</h1>
                    <p className="text-muted-foreground">
                        Create assignments, track submissions, and grade student work.
                    </p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create Assignment
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[550px]">
                        <form onSubmit={handleCreateAssignment}>
                            <DialogHeader>
                                <DialogTitle>Create New Assignment</DialogTitle>
                                <DialogDescription>
                                    Set up a new task for your students.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="class">Class</Label>
                                        <Select>
                                            <SelectTrigger id="class">
                                                <SelectValue placeholder="Select class" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="10-a">Grade 10-A</SelectItem>
                                                <SelectItem value="10-b">Grade 10-B</SelectItem>
                                                <SelectItem value="9-a">Grade 9-A</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Select>
                                            <SelectTrigger id="subject">
                                                <SelectValue placeholder="Select subject" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="math">Mathematics</SelectItem>
                                                <SelectItem value="eng">English</SelectItem>
                                                <SelectItem value="sci">Science</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="title">Assignment Title</Label>
                                    <Input id="title" placeholder="e.g., Chapter 5 Review" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="description">Instructions</Label>
                                    <Textarea id="description" placeholder="Describe the task details..." />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="due-date">Due Date</Label>
                                        <Input id="due-date" type="date" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="points">Total Points</Label>
                                        <Input id="points" type="number" placeholder="100" />
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Publish Assignment</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Active Assignments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Pending grading</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Submissions Today</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">14</div>
                        <p className="text-xs text-muted-foreground">From Grade 10-A</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">85%</div>
                        <p className="text-xs text-muted-foreground">Last Term</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Assignment List</CardTitle>
                    <CardDescription>
                        Manage your class assignments and view submission status.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Class</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Submissions</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {assignments.map((assignment) => (
                                <TableRow key={assignment.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-2">
                                            <FileText className="h-4 w-4 text-muted-foreground" />
                                            {assignment.title}
                                        </div>
                                    </TableCell>
                                    <TableCell>{assignment.class}</TableCell>
                                    <TableCell>{assignment.subject}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Calendar className="h-3 w-3 text-muted-foreground" />
                                            {assignment.dueDate}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Users className="h-4 w-4 text-muted-foreground" />
                                            <span>
                                                {assignment.submitted} <span className="text-muted-foreground">/ {assignment.total}</span>
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={assignment.status === "Active" ? "default" : "secondary"}>
                                            {assignment.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="icon" className="h-8 w-8">
                                                <Edit className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
