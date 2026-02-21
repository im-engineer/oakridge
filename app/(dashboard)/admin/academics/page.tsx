"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, GraduationCap, Users, Plus } from "lucide-react";

export default function AcademicsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Academic Management</h1>
                    <p className="text-muted-foreground">
                        Manage classes, subjects, timetables, and curriculum.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Term
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
                        <GraduationCap className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">48</div>
                        <p className="text-xs text-muted-foreground">Grades 1-12 active</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Subjects</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">32</div>
                        <p className="text-xs text-muted-foreground">Across all streams</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">145</div>
                        <p className="text-xs text-muted-foreground">100% attendance today</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Academic Year</CardTitle>
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2025-26</div>
                        <p className="text-xs text-muted-foreground">Term 2 in progress</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="classes" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="classes">Classes</TabsTrigger>
                    <TabsTrigger value="subjects">Subjects</TabsTrigger>
                    <TabsTrigger value="exams">Exam Schedule</TabsTrigger>
                </TabsList>
                <TabsContent value="classes" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Active Classes</CardTitle>
                            <CardDescription>
                                Overview of all active classes and their class teachers.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Class Name</TableHead>
                                        <TableHead>Section</TableHead>
                                        <TableHead>Class Teacher</TableHead>
                                        <TableHead>Students</TableHead>
                                        <TableHead>Room No</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {[
                                        { name: "Grade 10", section: "A", teacher: "Mr. John Doe", students: 32, room: "101" },
                                        { name: "Grade 10", section: "B", teacher: "Ms. Emily Davis", students: 30, room: "102" },
                                        { name: "Grade 12", section: "Science", teacher: "Dr. Alan Grant", students: 28, room: "SCI-LAB-1" },
                                        { name: "Grade 12", section: "Commerce", teacher: "Mrs. Linda White", students: 35, room: "204" },
                                        { name: "Grade 8", section: "C", teacher: "Mr. Robert Brown", students: 29, room: "305" },
                                    ].map((cls, i) => (
                                        <TableRow key={i}>
                                            <TableCell className="font-medium">{cls.name}</TableCell>
                                            <TableCell>{cls.section}</TableCell>
                                            <TableCell>{cls.teacher}</TableCell>
                                            <TableCell>{cls.students}</TableCell>
                                            <TableCell>{cls.room}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="subjects" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Subject Curriculum</CardTitle>
                            <CardDescription>
                                List of subjects offered for the current academic year.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Subject Code</TableHead>
                                        <TableHead>Subject Name</TableHead>
                                        <TableHead>Department</TableHead>
                                        <TableHead>Head of Dept</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {[
                                        { code: "MATH-101", name: "Mathematics", dept: "Science & Math", head: "Dr. Sarah" },
                                        { code: "ENG-202", name: "English Literature", dept: "Languages", head: "Mr. Williams" },
                                        { code: "PHY-303", name: "Physics", dept: "Science", head: "Prof. Einstein" },
                                        { code: "CS-404", name: "Computer Science", dept: "Technology", head: "Ms. Lovelace" },
                                    ].map((sub, i) => (
                                        <TableRow key={i}>
                                            <TableCell className="font-medium">{sub.code}</TableCell>
                                            <TableCell>{sub.name}</TableCell>
                                            <TableCell>{sub.dept}</TableCell>
                                            <TableCell>{sub.head}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="exams">
                    <Card>
                        <CardHeader>
                            <CardTitle>Upcoming Examinations</CardTitle>
                            <CardDescription>
                                Schedule for upcoming term assessments and finals.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Exam Name</TableHead>
                                        <TableHead>Start Date</TableHead>
                                        <TableHead>End Date</TableHead>
                                        <TableHead>Classes</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {[
                                        { name: "Mid-Term Assessment", start: "Mar 10, 2026", end: "Mar 20, 2026", classes: "All Grades", status: "Scheduled" },
                                        { name: "Science Practical", start: "Apr 05, 2026", end: "Apr 08, 2026", classes: "Grade 12", status: "Tentative" },
                                    ].map((exam, i) => (
                                        <TableRow key={i}>
                                            <TableCell className="font-medium">{exam.name}</TableCell>
                                            <TableCell>{exam.start}</TableCell>
                                            <TableCell>{exam.end}</TableCell>
                                            <TableCell>{exam.classes}</TableCell>
                                            <TableCell>
                                                <Badge variant="outline">{exam.status}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
