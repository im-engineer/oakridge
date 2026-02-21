import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Welcome back</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>Please select an option from the sidebar to continue.</p>
                </CardContent>
            </Card>
        </div>
    );
}
