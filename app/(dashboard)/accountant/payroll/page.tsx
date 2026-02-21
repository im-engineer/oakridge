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
import { Search, Download, DollarSign, Users, Briefcase } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

// Mock Data
const STAFF = [
    { id: "STF-001", name: "Dr. Sarah Thompson", role: "Principal", salary: 8500, status: "Paid", month: "February" },
    { id: "STF-002", name: "John Doe", role: "Teacher", salary: 4500, status: "Pending", month: "February" },
    { id: "STF-005", name: "Emily Davis", role: "Teacher", salary: 4200, status: "Paid", month: "February" },
    { id: "STF-006", name: "Michael Wilson", role: "Accountant", salary: 5000, status: "Pending", month: "February" },
    { id: "STF-007", name: "Jessica Taylor", role: "Librarian", salary: 3800, status: "Processing", month: "February" },
    { id: "STF-008", name: "David Anderson", role: "Transport", salary: 3500, status: "Paid", month: "February" },
];

export default function PayrollPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [openPayDialog, setOpenPayDialog] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState<any>(null);

    const filteredStaff = STAFF.filter(
        (s) =>
            s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleProcessPayment = (employee: any) => {
        setSelectedEmployee(employee);
        setOpenPayDialog(true);
    };

    const confirmPayment = () => {
        toast.success(`Salary processed for ${selectedEmployee.name}`);
        setOpenPayDialog(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Payroll Management</h1>
                    <p className="text-muted-foreground">
                        Manage staff salaries and generate payslips for February 2024.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                    <Button>
                        <DollarSign className="mr-2 h-4 w-4" />
                        Run Payroll Batch
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Payroll Cost</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$29,500</div>
                        <p className="text-xs text-muted-foreground">+2.5% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Employees Paid</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4 / 6</div>
                        <p className="text-xs text-muted-foreground">2 Pending processing</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                        <Briefcase className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Require immediate action</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Staff Salary List</CardTitle>
                    <div className="flex items-center py-4">
                        <div className="relative w-full max-w-sm">
                            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search employees..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-8"
                            />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Employee</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Basic Salary</TableHead>
                                <TableHead>Month</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredStaff.map((staff) => (
                                <TableRow key={staff.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex items-center gap-3">
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={`/avatars/${staff.id}.png`} />
                                                <AvatarFallback>{staff.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="text-sm font-medium">{staff.name}</p>
                                                <p className="text-xs text-muted-foreground">{staff.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>{staff.role}</TableCell>
                                    <TableCell>${staff.salary.toLocaleString()}</TableCell>
                                    <TableCell>{staff.month}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                staff.status === "Paid"
                                                    ? "default"
                                                    : staff.status === "Pending"
                                                        ? "destructive"
                                                        : "secondary"
                                            }
                                        >
                                            {staff.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {staff.status === "Paid" ? (
                                            <Button variant="ghost" size="sm">
                                                <Download className="mr-2 h-4 w-4" /> Payslip
                                            </Button>
                                        ) : (
                                            <Button size="sm" onClick={() => handleProcessPayment(staff)}>
                                                Process
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Dialog open={openPayDialog} onOpenChange={setOpenPayDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Process Salary Payment</DialogTitle>
                        <DialogDescription>
                            Confirm payment details for {selectedEmployee?.name}.
                        </DialogDescription>
                    </DialogHeader>
                    {selectedEmployee && (
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Basic Salary</Label>
                                    <Input value={`$${selectedEmployee.salary}`} readOnly />
                                </div>
                                <div className="space-y-2">
                                    <Label>Allowances</Label>
                                    <Input value="$200" readOnly />
                                </div>
                                <div className="space-y-2">
                                    <Label>Deductions (Tax/PF)</Label>
                                    <Input value="$150" readOnly />
                                </div>
                                <div className="space-y-2">
                                    <Label>Net Payable</Label>
                                    <Input value={`$${selectedEmployee.salary + 50}`} className="font-bold bg-green-50" readOnly />
                                </div>
                            </div>
                        </div>
                    )}
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setOpenPayDialog(false)}>Cancel</Button>
                        <Button onClick={confirmPayment}>
                            Confirm Transfer
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
