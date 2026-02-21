"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Bed, Users, Home, AlertCircle, Plus } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function HostelPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Hostel Management</h1>
                    <p className="text-muted-foreground">
                        Manage rooms, occupancy, and student allocation.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Allocate Room
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Capacity</CardTitle>
                        <Bed className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">500</div>
                        <p className="text-xs text-muted-foreground">Beds across 2 blocks</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Occupancy</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">420</div>
                        <div className="mt-2">
                            <Progress value={84} className="h-2" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2">84% Occupied</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Rooms Available</CardTitle>
                        <Home className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">35</div>
                        <p className="text-xs text-muted-foreground">Ready for allocation</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">5</div>
                        <p className="text-xs text-muted-foreground">Rooms under repair</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Room List</CardTitle>
                    <CardDescription>
                        Detailed view of rooms and their current occupants.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Room No</TableHead>
                                <TableHead>Block</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Occupants</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Warden</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { room: "A-101", block: "Boys Block A", type: "Double", occupants: "2/2", status: "Full", warden: "Mr. Sharma" },
                                { room: "A-102", block: "Boys Block A", type: "Double", occupants: "1/2", status: "Available", warden: "Mr. Sharma" },
                                { room: "B-201", block: "Girls Block B", type: "Triple", occupants: "3/3", status: "Full", warden: "Mrs. Kapoor" },
                                { room: "B-202", block: "Girls Block B", type: "Triple", occupants: "0/3", status: "Maintenance", warden: "Mrs. Kapoor" },
                                { room: "A-103", block: "Boys Block A", type: "Single", occupants: "1/1", status: "Full", warden: "Mr. Sharma" },
                            ].map((room, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{room.room}</TableCell>
                                    <TableCell>{room.block}</TableCell>
                                    <TableCell>{room.type}</TableCell>
                                    <TableCell>{room.occupants}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                room.status === "Full"
                                                    ? "secondary"
                                                    : room.status === "Maintenance"
                                                        ? "destructive"
                                                        : "default" // Available = default (green/primary)
                                            }
                                        >
                                            {room.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{room.warden}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
