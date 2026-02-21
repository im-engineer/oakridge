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
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Award, Users, AlertCircle } from "lucide-react";

export default function PerformancePage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Academic Performance</h1>
                <p className="text-muted-foreground">
                    Overview of school-wide academic achievements and areas for improvement.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Overall Pass Rate</CardTitle>
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">94.8%</div>
                        <p className="text-xs text-muted-foreground">+2.4% from last term</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Top Grade</CardTitle>
                        <Award className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">Grade 10</div>
                        <p className="text-xs text-muted-foreground">Average Score: 88%</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Student Attendance</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">96.2%</div>
                        <p className="text-xs text-muted-foreground">Average daily attendance</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">At Risk</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">12</div>
                        <p className="text-xs text-muted-foreground">Students need intervention</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Subject Performance (Avg)</CardTitle>
                        <CardDescription>Average scores across all grades</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>Mathematics</span>
                                <span className="font-bold">82%</span>
                            </div>
                            <Progress value={82} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>Science</span>
                                <span className="font-bold">78%</span>
                            </div>
                            <Progress value={78} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>English</span>
                                <span className="font-bold">88%</span>
                            </div>
                            <Progress value={88} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>Computer Science</span>
                                <span className="font-bold">92%</span>
                            </div>
                            <Progress value={92} />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                                <span>Social Studies</span>
                                <span className="font-bold">75%</span>
                            </div>
                            <Progress value={75} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Grade-wise Performance</CardTitle>
                        <CardDescription>Comparison of average scores by grade level</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Grade</TableHead>
                                    <TableHead>Avg Score</TableHead>
                                    <TableHead>Attendance</TableHead>
                                    <TableHead>Trend</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {[
                                    { grade: "Grade 12", score: "85%", attendance: "98%", trend: "Stable" },
                                    { grade: "Grade 11", score: "81%", attendance: "97%", trend: "Up" },
                                    { grade: "Grade 10", score: "88%", attendance: "99%", trend: "Up" },
                                    { grade: "Grade 9", score: "79%", attendance: "95%", trend: "Down" },
                                    { grade: "Grade 8", score: "84%", attendance: "96%", trend: "Stable" },
                                ].map((item, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-medium">{item.grade}</TableCell>
                                        <TableCell>{item.score}</TableCell>
                                        <TableCell>{item.attendance}</TableCell>
                                        <TableCell>
                                            <Badge variant={item.trend === "Down" ? "destructive" : "default"}>
                                                {item.trend}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
