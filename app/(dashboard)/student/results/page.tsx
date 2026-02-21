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
import { Download, Trophy, TrendingUp, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function ResultsPage() {
    const EXAMS = [
        { subject: "Mathematics", marks: 95, total: 100, grade: "A+", points: 10 },
        { subject: "Physics", marks: 88, total: 100, grade: "A", points: 9 },
        { subject: "Chemistry", marks: 92, total: 100, grade: "A+", points: 10 },
        { subject: "English", marks: 85, total: 100, grade: "A", points: 9 },
        { subject: "Computer Science", marks: 98, total: 100, grade: "A+", points: 10 },
        { subject: "History", marks: 78, total: 100, grade: "B+", points: 8 },
    ];

    const totalMarks = EXAMS.reduce((acc, curr) => acc + curr.marks, 0);
    const maxMarks = EXAMS.reduce((acc, curr) => acc + curr.total, 0);
    const percentage = Math.round((totalMarks / maxMarks) * 100);
    const cgpa = (percentage / 9.5).toFixed(1);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Exam Results</h1>
                    <p className="text-muted-foreground">
                        Term 1 - Academic Year 2023-2024
                    </p>
                </div>
                <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download Report Card
                </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Marks</CardTitle>
                        <Trophy className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalMarks} / {maxMarks}</div>
                        <p className="text-xs text-muted-foreground">Top 5% in class</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Percentage</CardTitle>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{percentage}%</div>
                        <Progress value={percentage} className="h-2 mt-2" />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">CGPA</CardTitle>
                        <Trophy className="h-4 w-4 text-yellow-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">{cgpa}</div>
                        <p className="text-xs text-muted-foreground">Outstanding</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Attendance</CardTitle>
                        <AlertCircle className="h-4 w-4 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">96%</div>
                        <p className="text-xs text-muted-foreground">Eligible for finals</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Subject-wise Breakdown</CardTitle>
                    <CardDescription>
                        Detailed analysis of your performance in each subject.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Subject</TableHead>
                                <TableHead>Marks Obtained</TableHead>
                                <TableHead>Total Marks</TableHead>
                                <TableHead>Grade</TableHead>
                                <TableHead className="text-right">Performance</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {EXAMS.map((exam) => (
                                <TableRow key={exam.subject}>
                                    <TableCell className="font-medium">{exam.subject}</TableCell>
                                    <TableCell>{exam.marks}</TableCell>
                                    <TableCell>{exam.total}</TableCell>
                                    <TableCell>
                                        <Badge variant={exam.grade.startsWith("A") ? "default" : "secondary"}>
                                            {exam.grade}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Progress value={(exam.marks / exam.total) * 100} className="h-2 w-[100px] inline-block" />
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
