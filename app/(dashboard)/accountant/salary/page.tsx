"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";

export default function SalaryPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Payroll Management</h1>
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Total Payroll Cost</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$145,000</div>
                        <p className="text-xs text-muted-foreground">For February 2026</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Processed</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">140/145</div>
                        <p className="text-xs text-muted-foreground">Staff paid</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium">Pending</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">5</div>
                        <p className="text-xs text-muted-foreground">Approvals required</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Staff Salary List</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Staff Name</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Basic</TableHead>
                                <TableHead>Allowances</TableHead>
                                <TableHead>Deductions</TableHead>
                                <TableHead>Net Pay</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Action</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { name: "John Doe", role: "Teacher", basic: "$3,000", allow: "$500", ded: "$200", net: "$3,300", status: "Paid" },
                                { name: "Jane Smith", role: "Teacher", basic: "$3,200", allow: "$500", ded: "$200", net: "$3,500", status: "Paid" },
                                { name: "Mike Johnson", role: "Driver", basic: "$1,800", allow: "$200", ded: "$100", net: "$1,900", status: "Pending" },
                                { name: "Sarah Wilson", role: "Admin", basic: "$2,500", allow: "$300", ded: "$150", net: "$2,650", status: "Paid" },
                            ].map((staff, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{staff.name}</TableCell>
                                    <TableCell>{staff.role}</TableCell>
                                    <TableCell>{staff.basic}</TableCell>
                                    <TableCell>{staff.allow}</TableCell>
                                    <TableCell className="text-red-500">{staff.ded}</TableCell>
                                    <TableCell className="font-bold">{staff.net}</TableCell>
                                    <TableCell>
                                        <Badge variant={staff.status === "Paid" ? "default" : "secondary"}>
                                            {staff.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Button variant="ghost" size="sm">
                                            <Download className="h-4 w-4" />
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
