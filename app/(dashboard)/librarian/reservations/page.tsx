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
import { Search, CheckCircle, XCircle, Clock } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function ReservationsPage() {
    const [reservations, setReservations] = useState([
        { id: 1, book: "To Kill a Mockingbird", user: "Alice Smith", role: "Student", date: "2024-03-14", status: "Pending" },
        { id: 2, book: "Introduction to Algorithms", user: "John Doe", role: "Teacher", date: "2024-03-13", status: "Ready" },
        { id: 3, book: "Clean Code", user: "Robert Brown", role: "Student", date: "2024-03-12", status: "Completed" },
        { id: 4, book: "Physics: Principles", user: "Emily Davis", role: "Teacher", date: "2024-03-14", status: "Pending" },
        { id: 5, book: "World History", user: "Michael Wilson", role: "Student", date: "2024-03-10", status: "Expired" },
    ]);

    const handleApprove = (id: number) => {
        setReservations(reservations.map(r => r.id === id ? { ...r, status: "Ready" } : r));
        toast.success("Reservation approved! Book is ready for pickup.");
    };

    const handleReject = (id: number) => {
        setReservations(reservations.map(r => r.id === id ? { ...r, status: "Rejected" } : r));
        toast.error("Reservation rejected.");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Book Reservations</h1>
                    <p className="text-muted-foreground">
                        Manage hold requests and book pickups.
                    </p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">5</div>
                        <p className="text-xs text-muted-foreground">Needs action</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Ready for Pickup</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">12</div>
                        <p className="text-xs text-muted-foreground">Books on hold shelf</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Completed Today</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">8</div>
                        <p className="text-xs text-muted-foreground">Issued to students</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Reservation List</CardTitle>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search reservations..."
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Book Title</TableHead>
                                <TableHead>Reserved By</TableHead>
                                <TableHead>Request Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {reservations.map((reservation) => (
                                <TableRow key={reservation.id}>
                                    <TableCell className="font-medium">{reservation.book}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Avatar className="h-6 w-6">
                                                <AvatarFallback>{reservation.user.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col">
                                                <span>{reservation.user}</span>
                                                <span className="text-xs text-muted-foreground">{reservation.role}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{reservation.date}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            reservation.status === "Ready" ? "default" :
                                                reservation.status === "Pending" ? "secondary" :
                                                    reservation.status === "Completed" ? "outline" :
                                                        "destructive"
                                        }>
                                            {reservation.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {reservation.status === "Pending" && (
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                                                    onClick={() => handleApprove(reservation.id)}
                                                    title="Approve"
                                                >
                                                    <CheckCircle className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                    onClick={() => handleReject(reservation.id)}
                                                    title="Reject"
                                                >
                                                    <XCircle className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        )}
                                        {reservation.status === "Ready" && (
                                            <Button variant="outline" size="sm" className="h-8">
                                                Issue Book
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
