"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, FileText, CheckCircle, Clock } from "lucide-react";

export default function AssignmentsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Assignments</h1>
                <p className="text-muted-foreground">
                    Track your homework, projects, and submissions.
                </p>
            </div>

            <Tabs defaultValue="pending" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="pending">Pending</TabsTrigger>
                    <TabsTrigger value="submitted">Submitted</TabsTrigger>
                    <TabsTrigger value="graded">Graded</TabsTrigger>
                </TabsList>

                <TabsContent value="pending" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {[
                        { title: "Algebra Problem Set 4", subject: "Math", due: "Tomorrow, 11:59 PM", type: "Homework" },
                        { title: "Photosynthesis Lab Report", subject: "Biology", due: "Feb 20, 2026", type: "Lab Report" },
                        { title: "Hamlet Essay Draft", subject: "English", due: "Feb 22, 2026", type: "Essay" },
                    ].map((hw, i) => (
                        <Card key={i}>
                            <CardHeader>
                                <div className="flex justify-between items-start">
                                    <Badge>{hw.subject}</Badge>
                                    <span className="text-xs text-muted-foreground">{hw.type}</span>
                                </div>
                                <CardTitle className="mt-2 text-lg">{hw.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center text-sm text-red-500">
                                    <Clock className="w-4 h-4 mr-2" />
                                    Due: {hw.due}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full">Upload Submission</Button>
                            </CardFooter>
                        </Card>
                    ))}
                </TabsContent>

                <TabsContent value="submitted">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4 p-4 border rounded-lg mb-4">
                                <FileText className="h-8 w-8 text-blue-500" />
                                <div className="flex-1">
                                    <h4 className="font-semibold">History Project: WWII</h4>
                                    <p className="text-sm text-muted-foreground">Submitted on Feb 14, 2026</p>
                                </div>
                                <Badge variant="secondary">In Review</Badge>
                            </div>
                            <div className="flex items-center gap-4 p-4 border rounded-lg">
                                <FileText className="h-8 w-8 text-blue-500" />
                                <div className="flex-1">
                                    <h4 className="font-semibold">Physics Optics Worksheet</h4>
                                    <p className="text-sm text-muted-foreground">Submitted on Feb 12, 2026</p>
                                </div>
                                <Badge variant="secondary">In Review</Badge>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="graded">
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4 p-4 border rounded-lg mb-4">
                                <CheckCircle className="h-8 w-8 text-green-500" />
                                <div className="flex-1">
                                    <h4 className="font-semibold">Chemistry Periodic Table Quiz</h4>
                                    <p className="text-sm text-muted-foreground">Graded on Feb 10, 2026</p>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg">18/20</div>
                                    <Badge className="bg-green-500">A-</Badge>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 border rounded-lg">
                                <CheckCircle className="h-8 w-8 text-green-500" />
                                <div className="flex-1">
                                    <h4 className="font-semibold">English Poetry Analysis</h4>
                                    <p className="text-sm text-muted-foreground">Graded on Feb 08, 2026</p>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-lg">45/50</div>
                                    <Badge className="bg-green-500">A</Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
