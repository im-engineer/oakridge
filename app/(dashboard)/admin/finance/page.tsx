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
import { DollarSign, CreditCard, TrendingUp, AlertTriangle, Download, Plus } from "lucide-react";

export default function FinancePage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Financial Overview</h1>
                    <p className="text-muted-foreground">
                        Track fee collections, expenses, and transaction history.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Download Report
                    </Button>
                    <Button>
                        <Plus className="mr-2 h-4 w-4" />
                        Record Transaction
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$125,000</div>
                        <p className="text-xs text-muted-foreground">+15% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Fees</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$45,231</div>
                        <p className="text-xs text-muted-foreground">Due this month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Expenses</CardTitle>
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$12,345</div>
                        <p className="text-xs text-muted-foreground">Salaries & Maintenance</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$67,424</div>
                        <p className="text-xs text-muted-foreground">+8% vs last year</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>
                        Latest fee payments and expense records.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Transaction ID</TableHead>
                                <TableHead>Name/Entity</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { id: "TXN-7890", name: "Alice Smith (Student Fee)", date: "Feb 14, 2026", type: "Credit", amount: "+$2,500", status: "Success" },
                                { id: "TXN-7891", name: "Maintenance Vendor", date: "Feb 13, 2026", type: "Debit", amount: "-$450", status: "Processed" },
                                { id: "TXN-7892", name: "John Doe (Salary)", date: "Feb 10, 2026", type: "Debit", amount: "-$3,200", status: "Processed" },
                                { id: "TXN-7893", name: "Bob Johnson (Library Fine)", date: "Feb 09, 2026", type: "Credit", amount: "+$15", status: "Success" },
                                { id: "TXN-7894", name: "Electricity Bill", date: "Feb 08, 2026", type: "Debit", amount: "-$1,200", status: "Pending" },
                            ].map((txn, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{txn.id}</TableCell>
                                    <TableCell>{txn.name}</TableCell>
                                    <TableCell>{txn.date}</TableCell>
                                    <TableCell>
                                        <Badge variant={txn.type === "Credit" ? "outline" : "secondary"}>
                                            {txn.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className={txn.type === "Credit" ? "text-green-600" : "text-red-600"}>
                                        {txn.amount}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                txn.status === "Success" || txn.status === "Processed"
                                                    ? "default"
                                                    : "secondary"
                                            }
                                        >
                                            {txn.status}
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
