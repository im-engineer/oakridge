"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Search, Printer } from "lucide-react";

export default function FeesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Fee Collection</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Collect Fee</CardTitle>
                    <CardDescription>Search for a student and record payment.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 items-end">
                        <div className="space-y-2">
                            <Label>Student ID / Name</Label>
                            <div className="relative">
                                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                                <Input placeholder="Search student..." className="pl-8" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label>Fee Type</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="tuition">Tuition Fee</SelectItem>
                                    <SelectItem value="transport">Transport Fee</SelectItem>
                                    <SelectItem value="hostel">Hostel Fee</SelectItem>
                                    <SelectItem value="library">Library Fine</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Payment Mode</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Mode" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="cash">Cash</SelectItem>
                                    <SelectItem value="card">Card</SelectItem>
                                    <SelectItem value="upi">UPI</SelectItem>
                                    <SelectItem value="cheque">Cheque</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <Button>Record Payment</Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Fee Records</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Receipt No</TableHead>
                                <TableHead>Student</TableHead>
                                <TableHead>Class</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { id: "REC-101", student: "Alice Smith", class: "10-A", amount: "$1,200", date: "Feb 15, 2026" },
                                { id: "REC-102", student: "Bob Jones", class: "9-B", amount: "$300", date: "Feb 15, 2026" },
                                { id: "REC-103", student: "Charlie Brown", class: "11-Sci", amount: "$2,500", date: "Feb 14, 2026" },
                            ].map((rec, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{rec.id}</TableCell>
                                    <TableCell>{rec.student}</TableCell>
                                    <TableCell>{rec.class}</TableCell>
                                    <TableCell>{rec.amount}</TableCell>
                                    <TableCell>{rec.date}</TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="sm">
                                            <Printer className="h-4 w-4 mr-2" />
                                            Print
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
