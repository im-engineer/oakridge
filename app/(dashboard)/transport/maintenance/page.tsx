"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function MaintenancePage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Maintenance Log</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Vehicle Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Vehicle No</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Last Service</TableHead>
                                <TableHead>Next Due</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>History</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { number: "DL-1P-4532", type: "Bus (50 Str)", last: "Jan 10, 2026", next: "Apr 10, 2026", status: "Good" },
                                { number: "DL-1P-1234", type: "Bus (50 Str)", last: "Dec 15, 2025", next: "Mar 15, 2026", status: "Due Soon" },
                                { number: "DL-1C-9988", type: "Van (12 Str)", last: "Feb 01, 2026", next: "May 01, 2026", status: "Good" },
                                { number: "DL-1P-5555", type: "Bus (AC)", last: "Nov 20, 2025", next: "Feb 20, 2026", status: "In Service" },
                            ].map((v, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{v.number}</TableCell>
                                    <TableCell>{v.type}</TableCell>
                                    <TableCell>{v.last}</TableCell>
                                    <TableCell>{v.next}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                v.status === "In Service"
                                                    ? "destructive"
                                                    : v.status === "Due Soon"
                                                        ? "secondary"
                                                        : "default"
                                            }
                                        >
                                            {v.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="sm">View Log</Button>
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
