"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

export default function TeacherStudentsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">My Students</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Class 10-A (Class Teacher)</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Roll No</TableHead>
                                <TableHead>Student Name</TableHead>
                                <TableHead>Guardian</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { roll: "1", name: "Alice Smith", guardian: "Robert Smith", contact: "555-0101" },
                                { roll: "2", name: "Bob Jones", guardian: "Mary Jones", contact: "555-0102" },
                                { roll: "3", name: "Charlie Brown", guardian: "Peter Brown", contact: "555-0103" },
                                { roll: "4", name: "Diana Prince", guardian: "Hippolyta", contact: "555-0104" },
                                { roll: "5", name: "Evan Wright", guardian: "Thomas Wright", contact: "555-0105" },
                            ].map((s, i) => (
                                <TableRow key={i}>
                                    <TableCell>{s.roll}</TableCell>
                                    <TableCell className="font-medium flex items-center gap-2">
                                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs">
                                            {s.name.charAt(0)}
                                        </div>
                                        {s.name}
                                    </TableCell>
                                    <TableCell>{s.guardian}</TableCell>
                                    <TableCell>{s.contact}</TableCell>
                                    <TableCell>
                                        <Button size="sm" variant="outline">Profile</Button>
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
