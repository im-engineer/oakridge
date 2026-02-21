"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { AlertCircle, CheckCircle, Clock, Plus } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

export default function ComplaintsPage() {
    const [complaints, setComplaints] = useState([
        { id: 1, type: "Maintenance", description: "Fan not working in Room 101", student: "Alice Smith", date: "2024-03-14", status: "Open", priority: "Medium" },
        { id: 2, type: "Food", description: "Cold dinner served", student: "Bob Johnson", date: "2024-03-13", status: "Resolved", priority: "Low" },
        { id: 3, type: "Discipline", description: "Noise complaint late night", student: "Warden", date: "2024-03-12", status: "In Progress", priority: "High" },
        { id: 4, type: "WIFI", description: "Internet slow on 2nd Floor", student: "David Lee", date: "2024-03-14", status: "Open", priority: "High" },
    ]);

    const handleResolve = (id: number) => {
        setComplaints(complaints.map(c => c.id === id ? { ...c, status: "Resolved" } : c));
        toast.success("Complaint marked as resolved.");
    };

    const handleAddComplaint = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Complaint logged successfully.");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Complaints & Issues</h1>
                    <p className="text-muted-foreground">
                        Track and resolve hostel maintenance and student issues.
                    </p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="destructive">
                            <Plus className="mr-2 h-4 w-4" />
                            Log Issue
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleAddComplaint}>
                            <DialogHeader>
                                <DialogTitle>Log New Issue</DialogTitle>
                                <DialogDescription>
                                    Report a maintenance problem or disciplinary issue.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="type">Type</Label>
                                    <Select>
                                        <SelectTrigger id="type">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="maintenance">Maintenance</SelectItem>
                                            <SelectItem value="food">Food/Mess</SelectItem>
                                            <SelectItem value="wifi">Internet/WIFI</SelectItem>
                                            <SelectItem value="discipline">Discipline</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="student">Reported By</Label>
                                    <Input id="student" placeholder="Student Name or Room No." required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="desc">Description</Label>
                                    <Textarea id="desc" placeholder="Details of the issue..." required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="priority">Priority</Label>
                                    <Select>
                                        <SelectTrigger id="priority">
                                            <SelectValue placeholder="Select priority" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="low">Low</SelectItem>
                                            <SelectItem value="medium">Medium</SelectItem>
                                            <SelectItem value="high">High</SelectItem>
                                            <SelectItem value="critical">Critical</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Submit Report</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Open Issues</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">3</div>
                        <p className="text-xs text-muted-foreground">Requires attention</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Resolved Today</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">5</div>
                        <p className="text-xs text-muted-foreground">Maintenance completed</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Avg Resolution Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4.5 hrs</div>
                        <p className="text-xs text-muted-foreground">Last 7 days</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Issues Log</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Reported By</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {complaints.map((complaint) => (
                                <TableRow key={complaint.id}>
                                    <TableCell className="text-xs text-muted-foreground">{complaint.date}</TableCell>
                                    <TableCell className="font-medium">{complaint.type}</TableCell>
                                    <TableCell>{complaint.description}</TableCell>
                                    <TableCell>{complaint.student}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            complaint.priority === "High" || complaint.priority === "Critical" ? "destructive" :
                                                complaint.priority === "Medium" ? "secondary" :
                                                    "outline"
                                        }>
                                            {complaint.priority}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            complaint.status === "Open" ? "destructive" :
                                                complaint.status === "In Progress" ? "secondary" :
                                                    "default"
                                        }>
                                            {complaint.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {complaint.status !== "Resolved" && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-green-600 hover:text-green-700"
                                                onClick={() => handleResolve(complaint.id)}
                                            >
                                                <CheckCircle className="mr-1 h-3 w-3" /> Resolve
                                            </Button>
                                        )}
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
