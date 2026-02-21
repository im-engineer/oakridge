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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Search, UserPlus, Phone, CreditCard, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Label } from "@/components/ui/label";

export default function DriversPage() {
    const [drivers, setDrivers] = useState([
        { id: 1, name: "Rajesh Kumar", license: "DL-KA-01-2020-00123", contact: "+91 98765 43210", status: "Active", route: "Route 1 (North)", expiry: "2028-05-15" },
        { id: 2, name: "Suresh Singh", license: "DL-KA-04-2018-98765", contact: "+91 98765 12345", status: "On Leave", route: "-", expiry: "2026-11-20" },
        { id: 3, name: "Amit Patel", license: "DL-KA-02-2021-45678", contact: "+91 63636 78901", status: "Active", route: "Route 5 (East)", expiry: "2029-01-10" },
        { id: 4, name: "Vikram Rao", license: "DL-KA-05-2019-11223", contact: "+91 75757 55443", status: "Suspended", route: "-", expiry: "2025-08-30" },
    ]);

    const handleAddDriver = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("New driver profile added successfully!");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Driver Management</h1>
                    <p className="text-muted-foreground">
                        Manage driver profiles, licenses, and assignments.
                    </p>
                </div>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button>
                            <UserPlus className="mr-2 h-4 w-4" />
                            Add Driver
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleAddDriver}>
                            <DialogHeader>
                                <DialogTitle>Add New Driver</DialogTitle>
                                <DialogDescription>
                                    Enter driver details and license information.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="contact">Contact Number</Label>
                                    <Input id="contact" placeholder="+91" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="license">License Number</Label>
                                    <Input id="license" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="expiry">License Expiry Date</Label>
                                    <Input id="expiry" type="date" required />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Save Profile</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Drivers</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">On Duty</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">20</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">On Leave</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">3</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">1</div>
                        <p className="text-xs text-muted-foreground">License renewal needed</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Driver Directory</CardTitle>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search drivers..."
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>License No.</TableHead>
                                <TableHead>Route Assigned</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>License Expiry</TableHead>
                                <TableHead className="text-right">Contact</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {drivers.map((driver) => (
                                <TableRow key={driver.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarFallback>{driver.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            {driver.name}
                                        </div>
                                    </TableCell>
                                    <TableCell className="font-mono text-xs">{driver.license}</TableCell>
                                    <TableCell>{driver.route}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            driver.status === "Active" ? "default" :
                                                driver.status === "On Leave" ? "secondary" :
                                                    "destructive"
                                        }>
                                            {driver.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className={new Date(driver.expiry) < new Date('2025-12-31') ? "text-red-600 font-medium" : ""}>
                                        {driver.expiry}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm">
                                            <Phone className="h-4 w-4 mr-1" /> Call
                                        </Button>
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
