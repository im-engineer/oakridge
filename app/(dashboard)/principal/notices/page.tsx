"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Megaphone, Plus, Trash2, Calendar, Send, Users } from "lucide-react";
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

// Mock Data
const INITIAL_NOTICES = [
    {
        id: 1,
        title: "Annual Sports Day Rescheduled",
        content: "Due to heavy rains, the Annual Sports Day scheduled for tomorrow has been postponed to next Friday.",
        target: "All",
        date: "2024-02-14",
        author: "Principal",
    },
    {
        id: 2,
        title: "Parent-Teacher Meeting for Grade 10",
        content: "A mandatory meeting for all Grade 10 parents regarding board exam preparations.",
        target: "Parents",
        date: "2024-02-12",
        author: "Principal",
    },
    {
        id: 3,
        title: "Staff Meeting - Urgent",
        content: "Briefing on new inspection guidelines at 3:00 PM in the Conference Room.",
        target: "Staff",
        date: "2024-02-10",
        author: "Principal",
    },
];

export default function NoticesPage() {
    const [notices, setNotices] = useState(INITIAL_NOTICES);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handlePostNotice = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);

        const newNotice = {
            id: Date.now(),
            title: formData.get("title") as string,
            content: formData.get("content") as string,
            target: formData.get("target") as string,
            date: new Date().toISOString().split('T')[0],
            author: "Principal",
        };

        setNotices([newNotice, ...notices]);
        setIsDialogOpen(false);
        toast.success("Notice published successfully!");
    };

    const handleDelete = (id: number) => {
        setNotices(notices.filter(n => n.id !== id));
        toast.succes("Notice deleted.");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Notice Board</h1>
                    <p className="text-muted-foreground">
                        Broadcast announcements to students, staff, and parents.
                    </p>
                </div>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            New Announcement
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                        <form onSubmit={handlePostNotice}>
                            <DialogHeader>
                                <DialogTitle>Create Announcement</DialogTitle>
                                <DialogDescription>
                                    This will be visible on the dashboards of the selected audience.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="title">Subject</Label>
                                    <Input id="title" name="title" placeholder="e.g. Holiday Announcement" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="target">Audience</Label>
                                    <Select name="target" defaultValue="All" required>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="All">Everyone (Public)</SelectItem>
                                            <SelectItem value="Staff">Staff Only</SelectItem>
                                            <SelectItem value="Students">Students Only</SelectItem>
                                            <SelectItem value="Parents">Parents Only</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="content">Message Content</Label>
                                    <Textarea id="content" name="content" className="min-h-[100px]" placeholder="Type your message here..." required />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">
                                    <Send className="mr-2 h-4 w-4" />
                                    Publish Notice
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-4">
                {notices.map((notice) => (
                    <Card key={notice.id} className="transition-all hover:shadow-md">
                        <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                            <div className="space-y-1">
                                <CardTitle className="text-xl flex items-center gap-2">
                                    <Megaphone className="h-5 w-5 text-primary" />
                                    {notice.title}
                                </CardTitle>
                                <CardDescription className="flex items-center gap-2 text-xs">
                                    <Calendar className="h-3 w-3" /> {notice.date}
                                    <span className="text-slate-300">|</span>
                                    <Users className="h-3 w-3" /> To: <span className="font-semibold text-foreground">{notice.target}</span>
                                </CardDescription>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-500" onClick={() => handleDelete(notice.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                                {notice.content}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
