"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Check, X, Clock, CalendarDays } from "lucide-react";
import { toast } from "sonner";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

// Mock Student Data
const STUDENTS = [
    { id: "S001", name: "Alice Smith", roll: 1, status: "Present" },
    { id: "S002", name: "Bob Johnson", roll: 2, status: "Present" },
    { id: "S003", name: "Charlie Davis", roll: 3, status: "Absent" },
    { id: "S004", name: "Diana Evans", roll: 4, status: "Present" },
    { id: "S005", name: "Ethan Hunt", roll: 5, status: "Late" },
    { id: "S006", name: "Fiona Green", roll: 6, status: "Present" },
    { id: "S007", name: "George White", roll: 7, status: "Present" },
    { id: "S008", name: "Hannah Black", roll: 8, status: "Present" },
];

export default function AttendancePage() {
    const [attendance, setAttendance] = useState(STUDENTS);
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    const handleStatusChange = (id: string, status: string) => {
        setAttendance(attendance.map(s =>
            s.id === id ? { ...s, status } : s
        ));
    };

    const handleSave = () => {
        toast.success("Attendance saved successfully for " + date);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "Present": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
            case "Absent": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
            case "Late": return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
            default: return "bg-slate-100 text-slate-700";
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Daily Attendance</h1>
                    <p className="text-muted-foreground">
                        Mark attendance for Class 10-A.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center border rounded-md px-3 py-2 bg-background">
                        <CalendarDays className="mr-2 h-4 w-4 text-muted-foreground" />
                        <span className="text-sm font-medium">{date}</span>
                    </div>
                    <Button onClick={handleSave}>
                        Save Attendance
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Class 10-A Student List</CardTitle>
                            <CardDescription>
                                Total Students: {attendance.length} | Present: {attendance.filter(s => s.status === "Present").length}
                            </CardDescription>
                        </div>
                        <Select defaultValue="10-A">
                            <SelectTrigger className="w-[120px]">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="10-A">Class 10-A</SelectItem>
                                <SelectItem value="10-B">Class 10-B</SelectItem>
                                <SelectItem value="9-A">Class 9-A</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {attendance.map((student) => (
                            <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="h-8 w-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-sm">
                                        {student.roll}
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Avatar>
                                            <AvatarImage src={`/avatars/${student.id}.png`} />
                                            <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <p className="font-medium">{student.name}</p>
                                            <p className="text-xs text-muted-foreground">ID: {student.id}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2">
                                    <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1">
                                        <button
                                            onClick={() => handleStatusChange(student.id, "Present")}
                                            className={`p-2 rounded-md transition-all ${student.status === "Present" ? "bg-white dark:bg-slate-700 shadow-sm text-green-600" : "text-slate-400 hover:text-slate-600"}`}
                                            title="Mark Present"
                                        >
                                            <Check className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(student.id, "Late")}
                                            className={`p-2 rounded-md transition-all ${student.status === "Late" ? "bg-white dark:bg-slate-700 shadow-sm text-yellow-600" : "text-slate-400 hover:text-slate-600"}`}
                                            title="Mark Late"
                                        >
                                            <Clock className="h-4 w-4" />
                                        </button>
                                        <button
                                            onClick={() => handleStatusChange(student.id, "Absent")}
                                            className={`p-2 rounded-md transition-all ${student.status === "Absent" ? "bg-white dark:bg-slate-700 shadow-sm text-red-600" : "text-slate-400 hover:text-slate-600"}`}
                                            title="Mark Absent"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                    <Badge className={`${getStatusColor(student.status)} w-20 justify-center hidden sm:flex`}>
                                        {student.status}
                                    </Badge>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
