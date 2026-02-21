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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, Download, TrendingUp, TrendingDown, DollarSign } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";

export default function ExpensesPage() {
    const [expenses, setExpenses] = useState([
        { id: 1, category: "Maintenance", description: "AC Repair - Library", date: "2024-03-10", amount: 450.00, status: "Approved", receipt: "inv-001.pdf" },
        { id: 2, category: "Utilities", description: "Electricity Bill - Feb", date: "2024-03-05", amount: 2500.00, status: "Paid", receipt: "inv-002.pdf" },
        { id: 3, category: "Supplies", description: "Chemistry Lab Chemicals", date: "2024-03-12", amount: 800.00, status: "Pending", receipt: "inv-003.pdf" },
        { id: 4, category: "Events", description: "Annual Sports Day Props", date: "2024-03-15", amount: 1200.00, status: "Draft", receipt: "-" },
        { id: 5, category: "Internet", description: "Campus Wi-Fi Subscription", date: "2024-03-01", amount: 300.00, status: "Paid", receipt: "inv-004.pdf" },
    ]);

    const handleAddExpense = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Expense recorded successfully!");
        // Logic to add expense
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Expense Tracking</h1>
                    <p className="text-muted-foreground">
                        Monitor and manage school operational expenses.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline">
                        <Download className="mr-2 h-4 w-4" />
                        Export Report
                    </Button>
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" />
                                Record Expense
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <form onSubmit={handleAddExpense}>
                                <DialogHeader>
                                    <DialogTitle>Record New Expense</DialogTitle>
                                    <DialogDescription>
                                        Add details for a new expenditure.
                                    </DialogDescription>
                                </DialogHeader>
                                <div className="grid gap-4 py-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="category">Category</Label>
                                            <Select>
                                                <SelectTrigger id="category">
                                                    <SelectValue placeholder="Select" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="maintenance">Maintenance</SelectItem>
                                                    <SelectItem value="utilities">Utilities</SelectItem>
                                                    <SelectItem value="supplies">Supplies</SelectItem>
                                                    <SelectItem value="events">Events</SelectItem>
                                                    <SelectItem value="salary">Salary/Wages</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="date">Date</Label>
                                            <Input id="date" type="date" required />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="description">Description</Label>
                                        <Input id="description" placeholder="e.g., Office Supplies" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="amount">Amount ($)</Label>
                                        <Input id="amount" type="number" step="0.01" placeholder="0.00" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="file">Receipt/Invoice</Label>
                                        <Input id="file" type="file" />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button type="submit">Save Expense</Button>
                                </DialogFooter>
                            </form>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Expenses (Mar)</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$5,250.00</div>
                        <p className="text-xs text-muted-foreground flex items-center text-red-500">
                            <TrendingUp className="mr-1 h-3 w-3" /> +12% from last month
                        </p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Budget Remaining</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">$14,750.00</div>
                        <p className="text-xs text-muted-foreground">75% of monthly budget left</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Largest Category</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Utilities</div>
                        <p className="text-xs text-muted-foreground">48% of total expenses</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Expense History</CardTitle>
                    <CardDescription>
                        Recent operational expenditures and their status.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Amount</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Receipt</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {expenses.map((expense) => (
                                <TableRow key={expense.id}>
                                    <TableCell>{expense.date}</TableCell>
                                    <TableCell className="font-medium">{expense.description}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline">{expense.category}</Badge>
                                    </TableCell>
                                    <TableCell>${expense.amount.toFixed(2)}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            expense.status === "Paid" ? "default" :
                                                expense.status === "Pending" ? "secondary" :
                                                    "outline"
                                        }>
                                            {expense.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {expense.receipt !== "-" && (
                                            <Button variant="ghost" size="sm" className="h-8 text-xs">
                                                Download
                                            </Button>
                                        )}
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
