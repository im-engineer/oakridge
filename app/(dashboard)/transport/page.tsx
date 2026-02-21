"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bus, MapPin, Wrench, AlertTriangle } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function TransportDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Transport Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Fleet</CardTitle>
                        <Bus className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">24</div>
                        <p className="text-xs text-muted-foreground">Buses & Vans</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">On Route</CardTitle>
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">18</div>
                        <p className="text-xs text-muted-foreground">Currently active</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">In Maintenance</CardTitle>
                        <Wrench className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-orange-600">2</div>
                        <p className="text-xs text-muted-foreground">Garage / Repair</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Incidents</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">0</div>
                        <p className="text-xs text-muted-foreground">Reports today</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Live Route Status</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Route No</TableHead>
                                <TableHead>Driver</TableHead>
                                <TableHead>Vehicle</TableHead>
                                <TableHead>Current Location</TableHead>
                                <TableHead>ETA School</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { route: "R-10", driver: "Mr. Singh", vehicle: "Bus 04 (DL-1P-4532)", loc: "Sector 14", eta: "10 mins", status: "On Time" },
                                { route: "R-05", driver: "Mr. Kumar", vehicle: "Bus 02 (DL-1P-1234)", loc: "Main Highway", eta: "25 mins", status: "Delayed" },
                                { route: "R-12", driver: "Mr. Yadav", vehicle: "Van 01 (DL-1C-9988)", loc: "School Gate", eta: "Arrived", status: "Arrived" },
                                { route: "R-08", driver: "Mr. Khan", vehicle: "Bus 07 (DL-1P-7766)", loc: "Sector 21", eta: "15 mins", status: "On Time" },
                            ].map((route, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{route.route}</TableCell>
                                    <TableCell>{route.driver}</TableCell>
                                    <TableCell>{route.vehicle}</TableCell>
                                    <TableCell>{route.loc}</TableCell>
                                    <TableCell>{route.eta}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                route.status === "Delayed"
                                                    ? "destructive"
                                                    : route.status === "Arrived"
                                                        ? "secondary"
                                                        : "default"
                                            }
                                        >
                                            {route.status}
                                        </Badge>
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
