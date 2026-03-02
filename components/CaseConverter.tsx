"use client";

import { Type, Copy } from "lucide-react";
import { useState, useMemo } from "react";

export default function CaseConverter() {
    const [text, setText] = useState("");

    const convert = useMemo(() => {
        if (!text) return {
            lowercase: "", uppercase: "", camelCase: "",
            PascalCase: "", snake_case: "", "kebab-case": "", CONSTANT_CASE: ""
        };

        const words = text.split(/[\s_-]+/).filter(Boolean);

        return {
            lowercase: text.toLowerCase(),
            uppercase: text.toUpperCase(),
            camelCase: words.map((w, i) => i === 0 ? w.toLowerCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(""),
            PascalCase: words.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(""),
            snake_case: words.map(w => w.toLowerCase()).join("_"),
            "kebab-case": words.map(w => w.toLowerCase()).join("-"),
            CONSTANT_CASE: words.map(w => w.toUpperCase()).join("_")
        };
    }, [text]);

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Case converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert text into various casing formats
                </p>
            </div>

            <div className="relative group mb-8">
                <Type className="absolute left-4 top-6 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type or paste your text here..."
                    className="w-full min-h-[120px] rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-4 py-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-medium placeholder:text-zinc-400 resize-y"
                />
            </div>

            <div className="space-y-3 relative z-10">
                {Object.entries(convert).map(([key, val], idx) => (
                    <div
                        key={key}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 rounded-2xl bg-white dark:bg-slate-900 p-2 pl-4 sm:pl-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-sky-300 dark:hover:border-sky-700/50 hover:shadow-md transition-all overflow-hidden animate-in zoom-in-95 duration-300"
                        style={{ animationDelay: `${idx * 40}ms`, animationFillMode: 'both' }}
                    >
                        <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 whitespace-nowrap min-w-[140px] tracking-wide uppercase">
                            {key}
                        </span>
                        <div className="flex-1 flex items-center bg-zinc-50 dark:bg-black/50 rounded-xl px-4 py-3 sm:py-2 border border-zinc-100 dark:border-zinc-800/80 group-hover:bg-sky-50/50 dark:group-hover:bg-sky-900/10 transition-colors">
                            <span className="font-mono text-sm break-all text-zinc-800 dark:text-zinc-200">
                                {val || "\u00A0"}
                            </span>
                        </div>
                        <button
                            onClick={() => navigator.clipboard.writeText(val)}
                            className="hidden sm:flex mx-2 p-2.5 text-zinc-400 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-500/20 rounded-xl transition-all hover:scale-105 active:scale-95"
                            title="Copy to clipboard"
                        >
                            <Copy className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
