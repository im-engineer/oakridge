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
import { Bus, MapPin, Users, Wrench, Plus } from "lucide-react";

export default function TransportPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Transport Management</h1>
                    <p className="text-muted-foreground">
                        Manage fleet, routes, drivers, and maintenance.
                    </p>
                </div>
                <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Route
                </Button>
            </div>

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
                        <CardTitle className="text-sm font-medium">Active Routes</CardTitle>
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">18</div>
                        <p className="text-xs text-muted-foreground">Covering 4 zones</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Students Transported</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">850</div>
                        <p className="text-xs text-muted-foreground">Daily commuters</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
                        <Wrench className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2</div>
                        <p className="text-xs text-muted-foreground">Vehicles in service</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Route Status</CardTitle>
                    <CardDescription>
                        Live status of all transport routes and vehicles.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Route No</TableHead>
                                <TableHead>Vehicle No</TableHead>
                                <TableHead>Driver Name</TableHead>
                                <TableHead>Contact</TableHead>
                                <TableHead>Capacity</TableHead>
                                <TableHead>Status</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {[
                                { route: "R-101", vehicle: "KA-01-AB-1234", driver: "Rajesh Kumar", contact: "+91 9876543210", capacity: "40/40", status: "On Route" },
                                { route: "R-102", vehicle: "KA-01-AB-5678", driver: "Suresh Singh", contact: "+91 9876543211", capacity: "35/40", status: "Completed" },
                                { route: "R-103", vehicle: "KA-01-AB-9012", driver: "Mahesh Babu", contact: "+91 9876543212", capacity: "0/40", status: "Maintenance" },
                                { route: "R-104", vehicle: "KA-01-AB-3456", driver: "Ganesh Rao", contact: "+91 9876543213", capacity: "28/30", status: "On Route" },
                                { route: "R-105", vehicle: "KA-01-AB-7890", driver: "Vijay Kumar", contact: "+91 9876543214", capacity: "40/40", status: "Delayed" },
                            ].map((item, i) => (
                                <TableRow key={i}>
                                    <TableCell className="font-medium">{item.route}</TableCell>
                                    <TableCell>{item.vehicle}</TableCell>
                                    <TableCell>{item.driver}</TableCell>
                                    <TableCell>{item.contact}</TableCell>
                                    <TableCell>{item.capacity}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                item.status === "On Route"
                                                    ? "default"
                                                    : item.status === "Maintenance" || item.status === "Delayed"
                                                        ? "destructive"
                                                        : "secondary"
                                            }
                                        >
                                            {item.status}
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
