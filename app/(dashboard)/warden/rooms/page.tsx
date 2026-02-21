"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bed, Users, AlertCircle, Plus } from "lucide-react";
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
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";

// Mock Data
const ROOMS = [
    { id: "101", block: "A", capacity: 4, occupied: 4, type: "AC", status: "Full", students: ["John Doe", "Mike Ross", "Harvey Specter", "Louis Litt"] },
    { id: "102", block: "A", capacity: 4, occupied: 2, type: "AC", status: "Available", students: ["Peter Parker", "Harry Osborn"] },
    { id: "103", block: "B", capacity: 6, occupied: 5, type: "Non-AC", status: "Available", students: ["Bruce Wayne", "Clark Kent", "Diana Prince", "Barry Allen", "Arthur Curry"] },
    { id: "104", block: "B", capacity: 6, occupied: 0, type: "Non-AC", status: "Vacant", students: [] },
    { id: "105", block: "C", capacity: 2, occupied: 2, type: "Premium", status: "Full", students: ["Tony Stark", "Steve Rogers"] },
    { id: "106", block: "C", capacity: 2, occupied: 1, type: "Premium", status: "Available", students: ["Natasha Romanoff"] },
];

export default function RoomsPage() {
    const [rooms, setRooms] = useState(ROOMS);
    const [isAllocating, setIsAllocating] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState<any>(null);

    const totalCapacity = rooms.reduce((acc, r) => acc + r.capacity, 0);
    const totalOccupied = rooms.reduce((acc, r) => acc + r.occupied, 0);
    const occupancyRate = Math.round((totalOccupied / totalCapacity) * 100);

    const handleAllocate = (e: React.FormEvent) => {
        e.preventDefault();
        if (selectedRoom) {
            const formData = new FormData(e.target as HTMLFormElement);
            const studentName = formData.get("studentName") as string;

            const updatedRooms = rooms.map(r => {
                if (r.id === selectedRoom.id) {
                    const newOccupied = r.occupied + 1;
                    return {
                        ...r,
                        occupied: newOccupied,
                        status: newOccupied === r.capacity ? "Full" : "Available",
                        students: [...r.students, studentName]
                    };
                }
                return r;
            });

            setRooms(updatedRooms);
            setIsAllocating(false);
            toast.success(`Allocated ${studentName} to Room ${selectedRoom.id}`);
        }
    };

    const openAllocationDialog = (room: any) => {
        if (room.status === "Full") {
            toast.error("Room is already full!");
            return;
        }
        setSelectedRoom(room);
        setIsAllocating(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Room Allocation</h1>
                    <p className="text-muted-foreground">
                        Manage hostel room inventory and student assignments.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Occupancy</CardTitle>
                        <Bed className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{occupancyRate}%</div>
                        <Progress value={occupancyRate} className="h-2 mt-2" />
                        <p className="text-xs text-muted-foreground mt-2">{totalOccupied} / {totalCapacity} Beds Filled</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Available Rooms</CardTitle>
                        <AlertCircle className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{rooms.filter(r => r.status !== "Full").length}</div>
                        <p className="text-xs text-muted-foreground">Ready for allocation</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                        <AlertCircle className="h-4 w-4 text-yellow-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Rooms under repair</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rooms.map((room) => (
                    <Card key={room.id} className="flex flex-col">
                        <CardHeader className="flex flex-row items-start justify-between pb-2">
                            <div>
                                <CardTitle className="text-lg">Room {room.id}</CardTitle>
                                <CardDescription>Block {room.block} • {room.type}</CardDescription>
                            </div>
                            <Badge variant={room.status === "Full" ? "secondary" : room.status === "Vacant" ? "outline" : "default"} className={room.status === "Available" ? "bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400" : ""}>
                                {room.status}
                            </Badge>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="space-y-4">
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Occupancy</span>
                                        <span className="font-medium">{room.occupied} / {room.capacity}</span>
                                    </div>
                                    <Progress value={(room.occupied / room.capacity) * 100} className="h-2" />
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-muted-foreground mb-2">RESIDENTS</p>
                                    <div className="flex flex-wrap gap-1">
                                        {room.students.length > 0 ? (
                                            room.students.map((student, i) => (
                                                <Badge key={i} variant="secondary" className="text-xs font-normal">
                                                    {student}
                                                </Badge>
                                            ))
                                        ) : (
                                            <span className="text-xs text-muted-foreground italic">No students assigned</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                        <div className="p-4 pt-0 mt-auto">
                            <Button className="w-full" variant="outline" disabled={room.status === "Full"} onClick={() => openAllocationDialog(room)}>
                                <Plus className="mr-2 h-4 w-4" />
                                Allocate Student
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>

            <Dialog open={isAllocating} onOpenChange={setIsAllocating}>
                <DialogContent>
                    <form onSubmit={handleAllocate}>
                        <DialogHeader>
                            <DialogTitle>Allocate Room {selectedRoom?.id}</DialogTitle>
                            <DialogDescription>
                                Assign a student to this room. Currently {selectedRoom?.occupied}/{selectedRoom?.capacity} occupied.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="studentId">Student ID/Name</Label>
                                <Input id="studentName" name="studentName" placeholder="Enter student name" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Check-in Date</Label>
                                <Input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button type="submit">Confirm Allocation</Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    );
}
