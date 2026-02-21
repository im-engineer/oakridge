"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    LayoutDashboard,
    Users,
    Calendar,
    BookOpen,
    Bus,
    Bed,
    CreditCard,
    Shield,
    FileText,
    Settings,
    LogOut,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import { useRouter } from "next/navigation";

// Define menu items for each role
const roleMenus = {
    admin: [
        { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
        { name: "Users", href: "/admin/users", icon: Users },
        { name: "Academics", href: "/admin/academics", icon: BookOpen },
        { name: "Transport", href: "/admin/transport", icon: Bus },
        { name: "Hostel", href: "/admin/hostel", icon: Bed },
        { name: "Finance", href: "/admin/finance", icon: CreditCard },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ],
    principal: [
        { name: "Dashboard", href: "/principal", icon: LayoutDashboard },
        { name: "Performance", href: "/principal/performance", icon: FileText },
        { name: "Staff", href: "/principal/staff", icon: Users },
        { name: "Announcements", href: "/principal/announcements", icon: Shield },
    ],
    teacher: [
        { name: "Dashboard", href: "/teacher", icon: LayoutDashboard },
        { name: "Classes", href: "/teacher/classes", icon: Users },
        { name: "Timetable", href: "/teacher/timetable", icon: Calendar },
        { name: "Students", href: "/teacher/students", icon: Users },
    ],
    student: [
        { name: "Dashboard", href: "/student", icon: LayoutDashboard },
        { name: "Assignments", href: "/student/assignments", icon: BookOpen },
        { name: "Timetable", href: "/student/timetable", icon: Calendar },
        { name: "Results", href: "/student/results", icon: FileText },
        { name: "Library", href: "/student/library", icon: BookOpen },
    ],
    accountant: [
        { name: "Dashboard", href: "/accountant", icon: LayoutDashboard },
        { name: "Fees Collection", href: "/accountant/fees", icon: CreditCard },
        { name: "Salary/Payroll", href: "/accountant/salary", icon: Users },
    ],
    librarian: [
        { name: "Dashboard", href: "/librarian", icon: LayoutDashboard },
        { name: "Books Catalog", href: "/librarian/catalog", icon: BookOpen },
        { name: "Issued Books", href: "/librarian/issued", icon: FileText },
    ],
    transport_incharge: [
        { name: "Dashboard", href: "/transport", icon: LayoutDashboard },
        { name: "Routes", href: "/transport/routes", icon: Bus },
        { name: "Maintenance", href: "/transport/maintenance", icon: Settings },
    ],
    hostel_warden: [
        { name: "Dashboard", href: "/warden", icon: LayoutDashboard },
        { name: "Rooms", href: "/warden/rooms", icon: Bed },
        { name: "Attendance", href: "/warden/attendance", icon: Users },
    ],
    security_guard: [
        { name: "Dashboard", href: "/security", icon: LayoutDashboard },
        { name: "Visitor Log", href: "/security/visitors", icon: Shield },
    ],
    parent: [
        { name: "Dashboard", href: "/parent", icon: LayoutDashboard },
        { name: "Fees", href: "/parent/fees", icon: CreditCard },
        { name: "Results", href: "/parent/results", icon: FileText },
    ],
    // Fallback for others
    default: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    ],
};

export function Sidebar() {
    const pathname = usePathname();
    const { user, logout } = useAuthStore();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.push("/login");
    };

    if (!user) return null;

    // @ts-ignore - Dynamic role access
    const menus = roleMenus[user.role] || roleMenus.default;

    return (
        <div className="flex h-full w-64 flex-col border-r bg-card text-card-foreground">
            <div className="flex h-16 items-center border-b px-6">
                <h2 className="text-xl font-bold tracking-tight text-primary">
                    Oakridge ERP
                </h2>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="grid gap-1 px-2">
                    {menus.map((item: any) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "group flex items-center rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                                pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground"
                            )}
                        >
                            <item.icon className="mr-3 h-5 w-5" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
            </div>
            <div className="border-t p-4">
                <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {user.name.charAt(0)}
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-medium">{user.name}</span>
                        <span className="text-xs text-muted-foreground capitalize">{user.role.replace('_', ' ')}</span>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-100 dark:hover:bg-red-900/10"
                    onClick={handleLogout}
                >
                    <LogOut className="mr-3 h-5 w-5" />
                    Log out
                </Button>
            </div>
        </div>
    );
}
