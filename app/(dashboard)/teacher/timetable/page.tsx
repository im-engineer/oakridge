"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function TimetablePage() {
    const timeSlots = ["09:00 - 10:00", "10:00 - 11:00", "11:00 - 11:30", "11:30 - 12:30", "12:30 - 01:30", "01:30 - 02:30"];
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    const schedule: Record<string, string[]> = {
        "Monday": ["Grade 10-A (Math)", "Grade 9-B (Math)", "BREAK", "Free Period", "Grade 12 (Adv Math)", "Prep"],
        "Tuesday": ["Grade 12 (Adv Math)", "Grade 10-A (Math)", "BREAK", "Grade 8-A (Basic)", "Free Period", "Meeting"],
        "Wednesday": ["Free Period", "Grade 9-B (Math)", "BREAK", "Grade 10-A (Math)", "Grade 8-A (Basic)", "Prep"],
        "Thursday": ["Grade 10-A (Math)", "Free Period", "BREAK", "Grade 12 (Adv Math)", "Grade 9-B (Math)", "Sports Duty"],
        "Friday": ["Grade 8-A (Basic)", "Grade 12 (Adv Math)", "BREAK", "Free Period", "Grade 10-A (Math)", "Club Activity"],
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Weekly Timetable</h1>
                <p className="text-muted-foreground">
                    Your class schedule for the current week.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Schedule View</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">Day</TableHead>
                                {timeSlots.map((slot, i) => (
                                    <TableHead key={i}>{slot}</TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {days.map((day) => (
                                <TableRow key={day}>
                                    <TableCell className="font-medium">{day}</TableCell>
                                    {schedule[day].map((subject, i) => (
                                        <TableCell key={i}>
                                            {subject === "BREAK" ? (
                                                <span className="text-muted-foreground italic">Break</span>
                                            ) : subject === "Free Period" ? (
                                                <span className="text-muted-foreground">Free</span>
                                            ) : (
                                                <Badge variant="secondary" className="whitespace-nowrap">
                                                    {subject}
                                                </Badge>
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
