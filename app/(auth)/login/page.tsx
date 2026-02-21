import { LoginForm } from "@/components/auth/login-form";
import { SchoolBackground } from "@/components/auth/school-background";
import { GraduationCap } from "lucide-react";

export default function LoginPage() {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
            <SchoolBackground />

            <div className="z-10 w-full max-w-md px-4 animate-in fade-in zoom-in duration-500 slide-in-from-bottom-5">
                <div className="mb-8 flex flex-col items-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md mb-4 ring-4 ring-white/40 shadow-xl">
                        <GraduationCap className="h-10 w-10 text-white drop-shadow-md" />
                    </div>
                    <h1 className="text-4xl font-black tracking-tight text-white drop-shadow-lg">
                        Oakridge International
                    </h1>
                    <p className="mt-2 text-lg font-medium text-white/90 drop-shadow-md">
                        Excellence in Education Management
                    </p>
                </div>

                <LoginForm />

                <p className="mt-8 text-center text-xs font-medium text-white/70">
                    &copy; {new Date().getFullYear()} Oakridge International School.
                    <br />Managed by NextGen ERP Solutions.
                </p>
            </div>
        </div>
    );
}
