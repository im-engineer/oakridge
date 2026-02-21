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

export default function StudentTimetablePage() {
    const timeSlots = ["09:00 - 10:00", "10:00 - 11:00", "11:00 - 11:30", "11:30 - 12:30", "12:30 - 01:30", "01:30 - 02:30"];
    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

    const schedule: Record<string, string[]> = {
        "Monday": ["Math", "Physics", "BREAK", "English", "History", "Sports"],
        "Tuesday": ["Chemistry", "Math", "BREAK", "Biology", "Computer", "Library"],
        "Wednesday": ["Physics", "Chemistry", "BREAK", "Math", "English", "Art"],
        "Thursday": ["Math", "English", "BREAK", "Hindi", "Geography", "Music"],
        "Friday": ["Biology", "Computer", "BREAK", "Math", "Physics", "Club"],
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Class Schedule</h1>
                <p className="text-muted-foreground">
                    Your weekly class timetable (Grade 10-A).
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Weekly View</CardTitle>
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
                                            ) : (
                                                <Badge variant="outline" className="whitespace-nowrap">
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
