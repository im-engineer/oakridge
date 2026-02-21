"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, BookOpen, Clock, ArrowRight } from "lucide-react";

export default function ClassesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Classes</h1>
                <p className="text-muted-foreground">
                    Manage your assigned classes, attendance, and grading.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {[
                    { name: "Grade 10 - Section A", subject: "Mathematics", students: 32, nextClass: "Today, 10:00 AM", attendance: "96%", avgGrade: "B+" },
                    { name: "Grade 9 - Section B", subject: "Mathematics", students: 28, nextClass: "Tomorrow, 09:00 AM", attendance: "92%", avgGrade: "A-" },
                    { name: "Grade 12 - Science", subject: "Advanced Math", students: 25, nextClass: "Today, 02:00 PM", attendance: "99%", avgGrade: "A" },
                    { name: "Grade 8 - Section A", subject: "Basic Math", students: 30, nextClass: "Wed, 11:00 AM", attendance: "88%", avgGrade: "B" },
                ].map((cls, i) => (
                    <Card key={i}>
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle>{cls.name}</CardTitle>
                                    <CardDescription>{cls.subject}</CardDescription>
                                </div>
                                <Badge variant="outline">{cls.students} Students</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-2 text-sm">
                                <Clock className="h-4 w-4 text-muted-foreground" />
                                <span>Next: {cls.nextClass}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Attendance</span>
                                <span className="font-bold">{cls.attendance}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Avg. Grade</span>
                                <span className="font-bold">{cls.avgGrade}</span>
                            </div>
                        </CardContent>
                        <CardFooter className="flex justify-between">
                            <Button variant="outline" size="sm">Attendance</Button>
                            <Button size="sm">View Class <ArrowRight className="ml-2 h-4 w-4" /></Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}
