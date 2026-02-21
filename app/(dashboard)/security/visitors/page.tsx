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
import { Search, LogIn, LogOut, Clock, UserPlus } from "lucide-react";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
const VISITORS = [
    { id: "VIS-101", name: "Robert Brown", contact: "9876543210", purpose: "Parent Meeting", host: "Principal", entryTime: "09:30 AM", exitTime: "10:45 AM", status: "Checked Out" },
    { id: "VIS-102", name: "Sarah Connor", contact: "8765432109", purpose: "Delivery", host: "Admin", entryTime: "11:00 AM", exitTime: "-", status: "On Campus" },
    { id: "VIS-103", name: "Kyle Reese", contact: "7654321098", purpose: "Maintenance", host: "Warden", entryTime: "11:15 AM", exitTime: "-", status: "On Campus" },
];

export default function VisitorsPage() {
    const [visitors, setVisitors] = useState(VISITORS);
    const [searchTerm, setSearchTerm] = useState("");
    const [isAddOpen, setIsAddOpen] = useState(false);

    const filteredVisitors = visitors.filter(
        (v) =>
            v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            v.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAddVisitor = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const newVisitor = {
            id: `VIS-${Math.floor(Math.random() * 1000)}`,
            name: formData.get("name") as string,
            contact: formData.get("contact") as string,
            purpose: formData.get("purpose") as string,
            host: formData.get("host") as string,
            entryTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            exitTime: "-",
            status: "On Campus",
        };
        setVisitors([newVisitor, ...visitors]);
        setIsAddOpen(false);
        toast.info("Visitor Entry Logged");
    };

    const handleCheckout = (id: string) => {
        setVisitors(visitors.map(v =>
            v.id === id
                ? { ...v, status: "Checked Out", exitTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
                : v
        ));
        toast.success("Visitor Checked Out");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Visitor Log</h1>
                    <p className="text-muted-foreground">
                        Track entry and exit of guests, parents, and vendors.
                    </p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-green-600 hover:bg-green-700">
                            <UserPlus className="mr-2 h-4 w-4" />
                            Log New Entry
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleAddVisitor}>
                            <DialogHeader>
                                <DialogTitle>Visitor Entry</DialogTitle>
                                <DialogDescription>
                                    Enter details of the visitor arriving at the gate.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Visitor Name</Label>
                                    <Input id="name" name="name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact">Phone Number</Label>
                                    <Input id="contact" name="contact" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="purpose">Purpose</Label>
                                        <Select name="purpose" defaultValue="Meeting">
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Meeting">Meeting</SelectItem>
                                                <SelectItem value="Parent Visit">Parent Visit</SelectItem>
                                                <SelectItem value="Delivery">Delivery</SelectItem>
                                                <SelectItem value="Maintenance">Maintenance</SelectItem>
                                                <SelectItem value="Other">Other</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="host">Meeting Whom?</Label>
                                        <Input id="host" name="host" placeholder="Staff Name" required />
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Log Entry</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Currently On Campus</CardTitle>
                        <LogIn className="h-4 w-4 text-green-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{visitors.filter(v => v.status === "On Campus").length}</div>
                        <p className="text-xs text-muted-foreground">Visitors active now</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total  Today</CardTitle>
                        <UserPlus className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{visitors.length}</div>
                        <p className="text-xs text-muted-foreground">Entries logged today</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Daily Visitor Register</CardTitle>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search visitor name or ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>ID</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Purpose</TableHead>
                                <TableHead>Host</TableHead>
                                <TableHead>In-Time</TableHead>
                                <TableHead>Out-Time</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredVisitors.map((visitor) => (
                                <TableRow key={visitor.id}>
                                    <TableCell className="font-mono text-xs">{visitor.id}</TableCell>
                                    <TableCell className="font-medium">{visitor.name}</TableCell>
                                    <TableCell>{visitor.contact}</TableCell>
                                    <TableCell>{visitor.purpose}</TableCell>
                                    <TableCell>{visitor.host}</TableCell>
                                    <TableCell>{visitor.entryTime}</TableCell>
                                    <TableCell>{visitor.exitTime}</TableCell>
                                    <TableCell>
                                        <Badge variant={visitor.status === "On Campus" ? "default" : "secondary"} className={visitor.status === "On Campus" ? "bg-green-500 hover:bg-green-600" : ""}>
                                            {visitor.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {visitor.status === "On Campus" && (
                                            <Button size="sm" variant="outline" onClick={() => handleCheckout(visitor.id)} className="text-red-600 hover:text-red-700 hover:bg-red-50">
                                                <LogOut className="mr-2 h-4 w-4" />
                                                Checkout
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
