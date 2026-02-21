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
import { Download, CreditCard, History, AlertCircle } from "lucide-react";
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

// Mock Data
const INVOICES = [
    { id: "INV-2024-001", description: "Term 2 Tuition Fee", amount: 2500, dueDate: "2024-02-28", status: "Pending" },
    { id: "INV-2024-002", description: "Transport Fee (Feb)", amount: 150, dueDate: "2024-02-15", status: "Overdue" },
];

const HISTORY = [
    { id: "TXN-987654", description: "Term 1 Tuition Fee", amount: 2500, date: "2023-09-10", method: "Credit Card", status: "Paid" },
    { id: "TXN-987655", description: "Annual Library Fee", amount: 100, date: "2023-08-01", method: "Bank Transfer", status: "Paid" },
    { id: "TXN-987656", description: "Uniform Kit", amount: 300, date: "2023-07-15", method: "Cash", status: "Paid" },
];

export default function FeesPage() {

    const handlePay = (invoiceId: string) => {
        toast.success(`Payment initiated for invoice ${invoiceId}`);
        // Simulate payment process
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Fee Payments</h1>
                    <p className="text-muted-foreground">
                        Manage tuition fees and other payments.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="md:col-span-2">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertCircle className="h-5 w-5 text-red-500" />
                            Pending Invoices
                        </CardTitle>
                        <CardDescription>
                            Please clear these dues to avoid late fees.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Invoice ID</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Due Date</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {INVOICES.map((inv) => (
                                    <TableRow key={inv.id}>
                                        <TableCell className="font-medium">{inv.id}</TableCell>
                                        <TableCell>{inv.description}</TableCell>
                                        <TableCell>{inv.dueDate}</TableCell>
                                        <TableCell>${inv.amount}</TableCell>
                                        <TableCell>
                                            <Badge variant={inv.status === "Overdue" ? "destructive" : "secondary"}>
                                                {inv.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Dialog>
                                                <DialogTrigger asChild>
                                                    <Button size="sm">Pay Now</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Make Payment</DialogTitle>
                                                        <DialogDescription>
                                                            Secure payment gateway for {inv.description}.
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <div className="grid gap-4 py-4">
                                                        <div className="flex items-center justify-between p-4 border rounded-md">
                                                            <span className="font-semibold">Total Amount</span>
                                                            <span className="text-xl font-bold">${inv.amount}</span>
                                                        </div>
                                                        <div className="space-y-2">
                                                            <Label>Card Details</Label>
                                                            <Input placeholder="0000 0000 0000 0000" />
                                                            <div className="grid grid-cols-2 gap-4">
                                                                <Input placeholder="MM/YY" />
                                                                <Input placeholder="CVC" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <DialogFooter>
                                                        <Button className="w-full" onClick={() => handlePay(inv.id)}>
                                                            Confirm Payment
                                                        </Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <CreditCard className="h-5 w-5 text-primary" />
                            Payment Summary
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between border-b pb-4">
                            <span className="text-sm text-muted-foreground">Total Paid (YTD)</span>
                            <span className="font-bold text-green-600">$2,900.00</span>
                        </div>
                        <div className="flex items-center justify-between border-b pb-4">
                            <span className="text-sm text-muted-foreground">Pending Dues</span>
                            <span className="font-bold text-red-600">$2,650.00</span>
                        </div>
                        <Button variant="outline" className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download Statement
                        </Button>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <History className="h-5 w-5 text-primary" />
                        Payment History
                    </CardTitle>
                    <CardDescription>
                        Records of all previous transactions.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Method</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Receipt</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {HISTORY.map((txn) => (
                                <TableRow key={txn.id}>
                                    <TableCell className="font-medium">{txn.id}</TableCell>
                                    <TableCell>{txn.description}</TableCell>
                                    <TableCell>{txn.date}</TableCell>
                                    <TableCell>{txn.method}</TableCell>
                                    <TableCell>${txn.amount}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 dark:bg-green-900/20">
                                            {txn.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="icon">
                                            <Download className="h-4 w-4 text-muted-foreground" />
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
