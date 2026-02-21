"use client";

import { Book, GraduationCap, Bus, Pencil, School, Globe, Microscope, Palette, Calculator, Atom, Dna, Trophy } from "lucide-react";
import { useEffect, useState } from "react";

export const SchoolBackground = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const icons = [
        { Icon: Book, size: 40, duration: "15s", delay: "0s" },
        { Icon: GraduationCap, size: 50, duration: "20s", delay: "2s" },
        { Icon: Bus, size: 45, duration: "18s", delay: "5s" },
        { Icon: Pencil, size: 35, duration: "25s", delay: "1s" },
        { Icon: School, size: 60, duration: "30s", delay: "8s" },
        { Icon: Globe, size: 42, duration: "22s", delay: "3s" },
        { Icon: Microscope, size: 48, duration: "28s", delay: "12s" },
        { Icon: Palette, size: 38, duration: "24s", delay: "7s" },
        { Icon: Calculator, size: 44, duration: "19s", delay: "15s" },
        { Icon: Atom, size: 55, duration: "26s", delay: "4s" },
        { Icon: Dna, size: 46, duration: "21s", delay: "9s" },
        { Icon: Trophy, size: 50, duration: "23s", delay: "6s" },
    ];

    // Fixed positions spread across the screen
    const positions = [
        { top: "10%", left: "10%" },
        { top: "20%", left: "80%" },
        { top: "70%", left: "15%" },
        { top: "80%", left: "70%" },
        { top: "40%", left: "30%" },
        { top: "60%", left: "90%" },
        { top: "15%", left: "50%" },
        { top: "85%", left: "40%" },
        { top: "30%", left: "5%" },
        { top: "50%", left: "60%" },
        { top: "25%", left: "25%" },
        { top: "75%", left: "85%" },
    ];

    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
            {/* Vibrant Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 animate-gradient-x" />

            {/* Overlay Patterns */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            {/* Floating Icons */}
            {icons.map((item, index) => {
                const pos = positions[index % positions.length];
                return (
                    <div
                        key={index}
                        className="absolute animate-float text-white/20 hover:text-white/40 transition-colors duration-300"
                        style={{
                            top: pos.top,
                            left: pos.left,
                            animationDuration: item.duration,
                            animationDelay: item.delay,
                        }}
                    >
                        <item.Icon size={item.size} />
                    </div>
                );
            })}

            {/* Large Decorative Graphic Bottom Right */}
            <div className="absolute -bottom-20 -right-20 text-white/5 rotate-12">
                <School size={600} />
            </div>

            {/* Large Decorative Graphic Top Left */}
            <div className="absolute -top-20 -left-20 text-white/5 -rotate-12">
                <GraduationCap size={400} />
            </div>
        </div>
    );
};
