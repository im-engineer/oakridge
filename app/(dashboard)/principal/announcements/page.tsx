"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AnnouncementsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Announcements</h1>

            <Card>
                <CardHeader>
                    <CardTitle>New Announcement</CardTitle>
                    <CardDescription>Post a message to staff or students.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid gap-2">
                        <Label>Title</Label>
                        <Input placeholder="Announcement Subject" />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label>Audience</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Audience" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">Everyone</SelectItem>
                                    <SelectItem value="staff">Staff Only</SelectItem>
                                    <SelectItem value="students">Students Only</SelectItem>
                                    <SelectItem value="parents">Parents Only</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Priority</Label>
                            <Select>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="normal">Normal</SelectItem>
                                    <SelectItem value="urgent">Urgent</SelectItem>
                                    <SelectItem value="critical">Critical</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className="grid gap-2">
                        <Label>Message</Label>
                        <Textarea placeholder="Type your message here..." />
                    </div>
                    <Button>Post Announcement</Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>History</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Title</TableHead>
                                <TableHead>Audience</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { date: "Feb 14, 2026", title: "Sports Day Rescheduled", audience: "Everyone", priority: "Normal", status: "Published" },
                                { date: "Feb 10, 2026", title: "Staff Meeting", audience: "Staff Only", priority: "Urgent", status: "Published" },
                                { date: "Feb 05, 2026", title: "Fee Payment Deadline", audience: "Parents Only", priority: "Critical", status: "Archived" },
                            ].map((a, i) => (
                                <TableRow key={i}>
                                    <TableCell>{a.date}</TableCell>
                                    <TableCell className="font-medium">{a.title}</TableCell>
                                    <TableCell>{a.audience}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                a.priority === "Critical"
                                                    ? "destructive"
                                                    : a.priority === "Urgent"
                                                        ? "secondary"
                                                        : "default"
                                            }
                                        >
                                            {a.priority}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{a.status}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
