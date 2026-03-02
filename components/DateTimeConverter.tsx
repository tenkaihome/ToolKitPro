"use client";

import { Copy, Clock, CalendarDays, RefreshCw } from "lucide-react";
import { useState, useEffect } from "react";
import { format, parseISO } from "date-fns";

export default function DateTimeConverter() {
    const [dateInput, setDateInput] = useState<string>("");
    const [inputType, setInputType] = useState<"Auto" | "Timestamp">("Auto");
    const [currentDate, setCurrentDate] = useState<Date>(new Date());
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        let intervalId: NodeJS.Timeout | undefined;

        try {
            if (!dateInput) {
                setCurrentDate(new Date());
                intervalId = setInterval(() => {
                    setCurrentDate(new Date());
                }, 1000);
                return () => {
                    if (intervalId) clearInterval(intervalId);
                };
            }

            let parsedDate = new Date();
            if (inputType === "Timestamp") {
                const ts = Number(dateInput);
                if (!isNaN(ts)) {
                    // Check if it's seconds or milliseconds
                    parsedDate = new Date(ts > 1e11 ? ts : ts * 1000);
                }
            } else {
                parsedDate = new Date(dateInput);
            }

            if (!isNaN(parsedDate.getTime())) {
                setCurrentDate(parsedDate);
            }
        } catch (e) {
            // ignore invalid dates
        }

        return () => {
            if (intervalId) clearInterval(intervalId);
        };
    }, [dateInput, inputType]);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    const formats = [
        { label: "JS locale date string", value: currentDate.toString() },
        { label: "ISO 8601", value: currentDate.toISOString() },
        { label: "ISO 9075", value: format(currentDate, "yyyy-MM-dd HH:mm:ss") },
        { label: "RFC 3339", value: currentDate.toISOString() },
        { label: "RFC 7231", value: currentDate.toUTCString() },
        { label: "Unix timestamp", value: Math.floor(currentDate.getTime() / 1000).toString() },
        { label: "Unix timestamp (ms)", value: currentDate.getTime().toString() },
    ];

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Date-time converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert date and time into the various different formats
                </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="relative flex-1 group">
                    <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                    <input
                        type="text"
                        value={dateInput}
                        onChange={(e) => setDateInput(e.target.value)}
                        placeholder="Put your date string here..."
                        className="w-full rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-4 py-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-medium placeholder:text-zinc-400"
                    />
                </div>
                <select
                    value={inputType}
                    onChange={(e) => setInputType(e.target.value as any)}
                    className="rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm px-6 py-4 text-slate-900 outline-none focus:border-sky-500 dark:border-zinc-800 dark:text-zinc-100 transition-all font-medium appearance-none cursor-pointer sm:w-48 bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%239CA3AF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65em_auto] bg-[right_1.25rem_center] bg-no-repeat"
                >
                    <option value="Auto">Auto</option>
                    <option value="Timestamp">Timestamp</option>
                    <option value="ISO String">ISO String</option>
                </select>
            </div>

            <div className="space-y-3 relative z-10">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/5 dark:to-black/5 pointer-events-none rounded-2xl" />
                {formats.map((fmt, idx) => (
                    <div
                        key={idx}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 rounded-2xl bg-white dark:bg-slate-900 p-2 pl-4 sm:pl-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-sky-300 dark:hover:border-sky-700/50 hover:shadow-md transition-all sm:h-auto overflow-hidden animate-in zoom-in-95 duration-300"
                        style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}
                    >
                        <span className="text-xs sm:text-sm font-semibold text-zinc-500 dark:text-zinc-400 whitespace-nowrap min-w-[140px] tracking-wide uppercase">
                            {fmt.label}
                        </span>
                        <div className="flex-1 flex items-center bg-zinc-50 dark:bg-black/50 rounded-xl px-4 py-3 sm:py-2 border border-zinc-100 dark:border-zinc-800/80 group-hover:bg-sky-50/50 dark:group-hover:bg-sky-900/10 transition-colors">
                            <span className="font-mono text-sm break-all text-zinc-800 dark:text-zinc-200">
                                {isMounted ? fmt.value : "\u00A0"}
                            </span>
                        </div>
                        <button
                            onClick={() => copyToClipboard(fmt.value)}
                            className="hidden sm:flex mx-2 p-2.5 text-zinc-400 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-500/20 rounded-xl transition-all hover:scale-105 active:scale-95"
                            title="Copy to clipboard"
                        >
                            <Copy className="h-4 w-4" />
                        </button>

                        {/* Mobile copy button */}
                        <button
                            onClick={() => copyToClipboard(fmt.value)}
                            className="sm:hidden w-full flex items-center justify-center gap-2 mt-2 py-2 text-zinc-500 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-500/20 rounded-xl transition-colors bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
                        >
                            <Copy className="h-4 w-4" /> Copy
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
