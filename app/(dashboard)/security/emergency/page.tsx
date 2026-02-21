"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Lock, Flame, Megaphone, CheckCircle } from "lucide-react";
import { toast } from "sonner";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";

export default function EmergencyPage() {
    const [activeAlert, setActiveAlert] = useState<string | null>(null);

    const triggerAlert = (type: string) => {
        setActiveAlert(type);
        toast.error(`EMERGENCY ALERT: ${type} Protocol Initiated!`, {
            duration: 5000,
            style: { background: "#ef4444", color: "white", border: "none" }
        });
    };

    const clearAlert = () => {
        setActiveAlert(null);
        toast.success("Emergency protocol deactivated. All clear.");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-red-600 flex items-center gap-2">
                        <AlertCircle className="h-8 w-8" /> Emergency Controls
                    </h1>
                    <p className="text-muted-foreground">
                        Trigger unified emergency protocols. USE WITH CAUTION.
                    </p>
                </div>
                {activeAlert && (
                    <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50" onClick={clearAlert}>
                        <CheckCircle className="mr-2 h-4 w-4" />
                        Mark All Clear
                    </Button>
                )}
            </div>

            {activeAlert && (
                <div className="rounded-lg border-2 border-red-500 bg-red-50 p-6 text-center animate-pulse dark:bg-red-950/20">
                    <h2 className="text-2xl font-bold text-red-600 tracking-widest uppercase mb-2">
                        {activeAlert} IN PROGRESS
                    </h2>
                    <p className="text-red-700 font-medium">
                        Automated notifications sent to Principal, Police, and Parents. Gates locked automatically.
                    </p>
                </div>
            )}

            <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-l-4 border-l-red-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-red-600">
                            <Flame className="h-5 w-5" /> Fire Alarm
                        </CardTitle>
                        <CardDescription>
                            Triggers fire evacuation protocol.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" className="w-full h-24 text-lg font-bold shadow-lg transition-transform active:scale-95">
                                    TRIGGER FIRE ALARM
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will activate fire sirens across all blocks and notify the fire department. This action cannot be undone.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className="bg-red-600 hover:bg-red-700" onClick={() => triggerAlert("FIRE ALARM")}>
                                        Yes, Activate Fire Protocol
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-orange-600">
                            <Lock className="h-5 w-5" /> Lockdown
                        </CardTitle>
                        <CardDescription>
                            Secures all perimeter gates and doors.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button className="w-full h-24 text-lg font-bold bg-orange-600 hover:bg-orange-700 shadow-lg transition-transform active:scale-95">
                                    INITIATE LOCKDOWN
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Confirm Lockdown?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will seal all electronic gates and send "Shelter in Place" alerts to all staff devices.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className="bg-orange-600 hover:bg-orange-700" onClick={() => triggerAlert("CAMPUS LOCKDOWN")}>
                                        Confirm Lockdown
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </CardContent>
                </Card>

                <Card className="border-l-4 border-l-blue-500">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-blue-600">
                            <Megaphone className="h-5 w-5" /> Mass Broadcast
                        </CardTitle>
                        <CardDescription>
                            Send urgent text/voice alert to everyone.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button className="w-full h-24 text-lg font-bold bg-blue-600 hover:bg-blue-700 shadow-lg transition-transform active:scale-95">
                                    SEND BROADCAST
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Send Emergency Broadcast?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This will send a priority notification to all parents and staff.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction className="bg-blue-600 hover:bg-blue-700" onClick={() => triggerAlert("GENERAL EMERGENCY")}>
                                        Send Alerts
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Emergency Logs</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {[
                            { date: "2024-02-10 10:15", type: "Drill", action: "Fire Drill Conducted", status: "Completed" },
                            { date: "2024-01-15 14:30", type: "Lockdown", action: "Perimeter Breach Test", status: "Completed" },
                        ].map((log, i) => (
                            <div key={i} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                                <div>
                                    <div className="font-semibold">{log.action}</div>
                                    <div className="text-xs text-muted-foreground">{log.date} - {log.type}</div>
                                </div>
                                <Badge variant="outline">{log.status}</Badge>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
