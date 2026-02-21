"use client";

import { useState } from "react";
import { useAuthStore } from "@/lib/store/auth-store";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/types/auth";
import { useRouter } from "next/navigation";
import { Loader2, LogIn, User, Mail, ShieldCheck, Lock } from "lucide-react";
import { toast } from "sonner";
import { MOCK_USERS } from "@/lib/mock-data";

export const LoginForm = () => {
    const defaultRole: UserRole = "student";
    const defaultUser = MOCK_USERS.find((u) => u.role === defaultRole);

    const [email, setEmail] = useState(defaultUser?.email || "");
    const [role, setRole] = useState<UserRole>(defaultRole);
    const { login, isLoading } = useAuthStore();
    const router = useRouter();

    const handleRoleChange = (val: UserRole) => {
        setRole(val);
        const user = MOCK_USERS.find((u) => u.role === val);
        if (user) {
            setEmail(user.email);
        } else {
            setEmail("");
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await login(email, role);
            toast.success(`Welcome back, ${role.charAt(0).toUpperCase() + role.slice(1)}!`);

            const routes = {
                admin: "/admin",
                principal: "/principal",
                teacher: "/teacher",
                student: "/student",
                parent: "/parent",
                accountant: "/accountant",
                librarian: "/librarian",
                transport_incharge: "/transport",
                hostel_warden: "/warden",
                security_guard: "/security"
            };

            router.push(routes[role] || "/dashboard");

        } catch (error) {
            toast.error("Failed to login. Please check credentials.");
        }
    };

    return (
        <Card className="w-full shadow-2xl border-0 bg-white/95 backdrop-blur-xl dark:bg-slate-950/80 ring-1 ring-white/20">
            <CardHeader className="space-y-1 pb-2">
                <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                    Oakridge Portal
                </CardTitle>
                <CardDescription className="text-center font-medium">
                    Secure Access Gateway
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="role" className="text-sm font-semibold flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-indigo-600" /> Select Role
                        </Label>
                        <Select
                            onValueChange={(val) => handleRoleChange(val as UserRole)}
                            defaultValue={role}
                        >
                            <SelectTrigger id="role" className="h-11 border-slate-200 bg-slate-50 focus:ring-indigo-500">
                                <SelectValue placeholder="Select your role" />
                            </SelectTrigger>
                            <SelectContent className="max-h-[300px]">
                                {[
                                    { val: "admin", label: "Administrator", icon: "🛡️" },
                                    { val: "principal", label: "Principal", icon: "👨‍🏫" },
                                    { val: "teacher", label: "Teacher", icon: "📚" },
                                    { val: "student", label: "Student", icon: "🎓" },
                                    { val: "parent", label: "Parent", icon: "👨‍👩‍👧" },
                                    { val: "accountant", label: "Accountant", icon: "💰" },
                                    { val: "librarian", label: "Librarian", icon: "📖" },
                                    { val: "transport_incharge", label: "Transport", icon: "🚌" },
                                    { val: "hostel_warden", label: "Warden", icon: "🏠" },
                                    { val: "security_guard", label: "Security", icon: "👮" },
                                ].map((r) => (
                                    <SelectItem key={r.val} value={r.val}>
                                        <span className="flex items-center gap-2">
                                            <span>{r.icon}</span> {r.label}
                                        </span>
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold flex items-center gap-2">
                            <Mail className="w-4 h-4 text-indigo-600" /> Email Address
                        </Label>
                        <div className="relative">
                            <User className="absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                            <Input
                                id="email"
                                placeholder="name@oakridge.edu"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="pl-10 h-11 border-slate-200 bg-slate-50 focus:ring-indigo-500"
                                required
                            />
                        </div>
                    </div>

                    <Button
                        className="w-full h-12 text-base font-bold tracking-wide bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02]"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Authenticating...
                            </>
                        ) : (
                            <>
                                <LogIn className="mr-2 h-5 w-5" />
                                Access Dashboard
                            </>
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
};
