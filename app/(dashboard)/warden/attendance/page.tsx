"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Check, X, Clock } from "lucide-react";

export default function WardenAttendancePage() {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">Nightly Check</h1>
                <div className="text-muted-foreground">Date: Feb 15, 2026</div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Student List - Block A (First Floor)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Room</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Roll No</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { room: "A-101", name: "John Doe", roll: "1234", status: "Pending" },
                                { room: "A-101", name: "Mike Ross", roll: "1235", status: "Marked Present" },
                                { room: "A-102", name: "Sam Wilson", roll: "1236", status: "Pending" },
                                { room: "A-103", name: "Steve Rogers", roll: "1237", status: "Pending" },
                            ].map((s, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{s.room}</TableCell>
                                    <TableCell>{s.name}</TableCell>
                                    <TableCell>{s.roll}</TableCell>
                                    <TableCell className={s.status === "Marked Present" ? "text-green-600 font-medium" : "text-muted-foreground"}>
                                        {s.status}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-green-600 hover:text-green-700 hover:bg-green-50">
                                                <Check className="h-4 w-4" />
                                            </Button>
                                            <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50">
                                                <X className="h-4 w-4" />
                                            </Button>
                                            <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-orange-600 hover:text-orange-700 hover:bg-orange-50">
                                                <Clock className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <div className="mt-4 flex justify-end">
                        <Button>Submit Attendance</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
