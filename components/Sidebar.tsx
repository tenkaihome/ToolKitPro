"use client";

import {
    CalendarClock,
    ArrowRightLeft,
    WholeWord,
    KeyRound,
    FileKey,
    Palette,
    Type,
    Plane,
    Binary,
    Globe2
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
    isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
    const pathname = usePathname();

    const tools = [
        { title: "Date-time converter", icon: CalendarClock, href: "/" },
        { title: "Integer base converter", icon: ArrowRightLeft, href: "/integer-base-converter" },
        { title: "Roman numeral converter", icon: WholeWord, href: "/roman-numeral-converter" },
        { title: "Base64 string encoder/...", icon: KeyRound, href: "/base64-string-converter" },
        { title: "Base64 file converter", icon: FileKey, href: "/base64-file-converter" },
        { title: "Color converter", icon: Palette, href: "/color-converter" },
        { title: "Case converter", icon: Type, href: "/case-converter" },
        { title: "Text to NATO alphabet", icon: Plane, href: "/nato-alphabet" },
        { title: "Text to ASCII binary", icon: Binary, href: "/ascii-binary" },
        { title: "Text to Unicode", icon: Globe2, href: "/text-to-unicode" },
    ];

    return (
        <aside
            className={`
        ${isOpen ? "translate-x-0 w-64" : "-translate-x-full w-0"}
        transition-all duration-300 ease-in-out
        flex-shrink-0 bg-[#0ea5e9]/10 dark:bg-[#111827] border-r border-zinc-200 dark:border-zinc-800
        overflow-y-auto h-screen hidden md:flex flex-col
      `}
        >
            <div className="p-6 pb-4 bg-gradient-to-br from-sky-500 to-cyan-600 rounded-br-[60px] text-white">
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 bg-white/20 rounded-xl backdrop-blur-md flex items-center justify-center border border-white/30 shadow-lg">
                        <span className="font-bold text-xl tracking-tighter">TO</span>
                    </div>
                    <h1 className="text-2xl font-black tracking-tight drop-shadow-sm">ToolKit Pro</h1>
                </div>
                <p className="text-sm font-medium text-white/80 pl-1">Handy tools for developers</p>
            </div>

            <nav className="flex-1 px-3 py-6">
                <div className="mb-2">
                    <button className="flex w-full items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-50 rounded-lg group">
                        <span>Converter</span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">▼</span>
                    </button>
                </div>

                <ul className="space-y-1">
                    {tools.map((tool, idx) => {
                        const isActive = pathname === tool.href;
                        return (
                            <li key={idx}>
                                <Link
                                    href={tool.href}
                                    className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${isActive
                                            ? "bg-sky-100 text-sky-700 dark:bg-sky-500/10 dark:text-sky-400 shadow-sm border border-sky-200 dark:border-sky-500/20"
                                            : "text-zinc-600 hover:bg-white hover:shadow-sm dark:text-zinc-300 dark:hover:bg-zinc-800/50 dark:hover:text-zinc-50"
                                        }
                `}
                                >
                                    <tool.icon className={`h-4 w-4 ${isActive ? "text-sky-600 dark:text-sky-400/80" : "text-zinc-400 dark:text-zinc-500"}`} />
                                    {tool.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>

            </nav>
        </aside>
    );
}
