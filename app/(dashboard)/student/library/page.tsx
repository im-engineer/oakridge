"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function StudentLibraryPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">My Library</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Borrowed Books</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Issued Date</TableHead>
                                <TableHead>Due Date</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { title: "Introduction to Algorithms", in: "Feb 01", due: "Feb 15", status: "Due Today" },
                                { title: "Organic Chemistry Vol 1", in: "Feb 10", due: "Feb 24", status: "Active" },
                            ].map((b, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{b.title}</TableCell>
                                    <TableCell>{b.in}</TableCell>
                                    <TableCell>{b.due}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                b.status === "Due Today"
                                                    ? "destructive"
                                                    : "default"
                                            }
                                        >
                                            {b.status}
                                        </Badge>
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
