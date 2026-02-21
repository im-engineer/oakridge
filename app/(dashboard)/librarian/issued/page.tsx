"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle } from "lucide-react";

export default function IssuedBooksPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Issued Books</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Circulation Log</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Book Title</TableHead>
                                <TableHead>Issued To</TableHead>
                                <TableHead>Issue Date</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Fine</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { title: "Clean Code", student: "Alice Smith (10-A)", issue: "Feb 01, 2026", due: "Feb 15, 2026", status: "Due Today", fine: "-" },
                                { title: "The Hobbit", student: "Bob Jones (9-B)", issue: "Jan 20, 2026", due: "Feb 04, 2026", status: "Overdue", fine: "$5.00" },
                                { title: "Calculus Vol 1", student: "Charlie (12-Sci)", issue: "Feb 10, 2026", due: "Feb 24, 2026", status: "Active", fine: "-" },
                                { title: "Physics Concepts", student: "David (11-Sci)", issue: "Feb 12, 2026", due: "Feb 26, 2026", status: "Active", fine: "-" },
                            ].map((record, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{record.title}</TableCell>
                                    <TableCell>{record.student}</TableCell>
                                    <TableCell>{record.issue}</TableCell>
                                    <TableCell>{record.due}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                record.status === "Overdue"
                                                    ? "destructive"
                                                    : record.status === "Due Today"
                                                        ? "secondary"
                                                        : "default"
                                            }
                                        >
                                            {record.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-red-600 font-medium">{record.fine}</TableCell>
                                    <TableCell>
                                        <Button size="sm" variant={record.status === "Overdue" ? "destructive" : "outline"}>
                                            Return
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
