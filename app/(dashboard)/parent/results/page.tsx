"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function ParentResultsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Academic Results</h1>

            <div className="space-y-4">
                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Mid-Term Examinations</CardTitle>
                            <Badge variant="outline">Oct 2025</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Marks Obtained</TableHead>
                                    <TableHead>Max Marks</TableHead>
                                    <TableHead>Grade</TableHead>
                                    <TableHead>Remarks</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {[
                                    { sub: "Mathematics", ob: "85", max: "100", gr: "A", rem: "Excellent" },
                                    { sub: "Science", ob: "78", max: "100", gr: "B+", rem: "Good" },
                                    { sub: "English", ob: "92", max: "100", gr: "A+", rem: "Outstanding" },
                                    { sub: "History", ob: "88", max: "100", gr: "A", rem: "Very Good" },
                                    { sub: "Computer Sci", ob: "95", max: "100", gr: "A+", rem: "Excellent" },
                                ].map((r, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-medium">{r.sub}</TableCell>
                                        <TableCell>{r.ob}</TableCell>
                                        <TableCell>{r.max}</TableCell>
                                        <TableCell className="font-bold">{r.gr}</TableCell>
                                        <TableCell>{r.rem}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <div className="mt-4 flex justify-between items-center font-bold px-2">
                            <span>Total</span>
                            <span>438 / 500 (87.6%)</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle>Unit Test 1</CardTitle>
                            <Badge variant="outline">Aug 2025</Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Subject</TableHead>
                                    <TableHead>Marks Obtained</TableHead>
                                    <TableHead>Max Marks</TableHead>
                                    <TableHead>Grade</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {[
                                    { sub: "Mathematics", ob: "22", max: "25", gr: "A" },
                                    { sub: "Science", ob: "20", max: "25", gr: "B+" },
                                    { sub: "English", ob: "24", max: "25", gr: "A+" },
                                ].map((r, i) => (
                                    <TableRow key={i}>
                                        <TableCell className="font-medium">{r.sub}</TableCell>
                                        <TableCell>{r.ob}</TableCell>
                                        <TableCell>{r.max}</TableCell>
                                        <TableCell className="font-bold">{r.gr}</TableCell>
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
