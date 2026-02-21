"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Bus, MapPin, Clock, Users, Plus, Edit } from "lucide-react";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

// Mock Data
const ROUTES = [
    {
        id: "RT-01",
        name: "North City Express",
        driver: "John Michael",
        busNo: "TN-01-AB-1234",
        capacity: 40,
        students: 35,
        stops: ["Central Station", "Market Road", "City Park", "School"],
        startTime: "07:30 AM",
        status: "Active"
    },
    {
        id: "RT-02",
        name: "Suburban Shuttle",
        driver: "David Wilson",
        busNo: "TN-01-XY-5678",
        capacity: 40,
        students: 38,
        stops: ["Hill View", "River Side", "Tech Park", "School"],
        startTime: "07:15 AM",
        status: "Active"
    },
    {
        id: "RT-03",
        name: "East Coast Line",
        driver: "Sarah Connor",
        busNo: "TN-01-ZZ-9999",
        capacity: 30,
        students: 15,
        stops: ["Beach Road", "Harbor View", "School"],
        startTime: "07:45 AM",
        status: "Maintenance"
    },
];

export default function RoutesPage() {
    const [routes, setRoutes] = useState(ROUTES);
    const [isAddOpen, setIsAddOpen] = useState(false);

    const handleAddRoute = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData(e.target as HTMLFormElement);
        const newRoute = {
            id: `RT-0${routes.length + 1}`,
            name: formData.get("name") as string,
            driver: "Unassigned",
            busNo: formData.get("busNo") as string,
            capacity: parseInt(formData.get("capacity") as string),
            students: 0,
            stops: (formData.get("stops") as string).split(',').map(s => s.trim()),
            startTime: formData.get("startTime") as string,
            status: "Active"
        };
        setRoutes([...routes, newRoute]);
        setIsAddOpen(false);
        toast.success("New route created successfully");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Route Management</h1>
                    <p className="text-muted-foreground">
                        Optimize bus routes and manage stoppages.
                    </p>
                </div>
                <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" />
                            Create New Route
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <form onSubmit={handleAddRoute}>
                            <DialogHeader>
                                <DialogTitle>Add New Route</DialogTitle>
                                <DialogDescription>
                                    Define a new bus route and its primary stops.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Route Name</Label>
                                    <Input id="name" name="name" placeholder="e.g. West End Loop" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="busNo">Bus Number</Label>
                                        <Input id="busNo" name="busNo" placeholder="XX-00-YY-0000" required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="capacity">Capacity</Label>
                                        <Input id="capacity" name="capacity" type="number" defaultValue="40" required />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="startTime">Start Time</Label>
                                    <Input id="startTime" name="startTime" type="time" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="stops">Stops (comma separated)</Label>
                                    <Textarea id="stops" name="stops" placeholder="Stop A, Stop B, Stop C..." required />
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit">Save Route</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {routes.map((route) => (
                    <Card key={route.id} className="flex flex-col">
                        <CardHeader className="flex flex-row items-start justify-between pb-2">
                            <div>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Bus className="h-5 w-5 text-primary" />
                                    {route.name}
                                </CardTitle>
                                <CardDescription>{route.busNo}</CardDescription>
                            </div>
                            <Badge variant={route.status === "Active" ? "default" : "destructive"}>
                                {route.status}
                            </Badge>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    <span>Starts at {route.startTime}</span>
                                </div>
                                <div className="flex items-center gap-2 font-medium">
                                    <Users className="h-4 w-4" />
                                    <span>{route.students} / {route.capacity}</span>
                                </div>
                            </div>

                            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-2 pl-4 py-2 space-y-4">
                                {route.stops.map((stop, i) => (
                                    <div key={i} className="relative text-sm">
                                        <div className="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-slate-300 dark:border-slate-950" />
                                        <span className={i === route.stops.length - 1 ? "font-semibold text-primary" : ""}>
                                            {stop}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-slate-50 dark:bg-slate-900 p-3 rounded-md text-sm">
                                <span className="text-muted-foreground">Driver: </span>
                                <span className="font-medium">{route.driver}</span>
                            </div>
                        </CardContent>
                        <div className="p-4 pt-0 mt-auto flex gap-2">
                            <Button variant="outline" className="w-full">
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </Button>
                            <Button variant="outline" size="icon">
                                <MapPin className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
