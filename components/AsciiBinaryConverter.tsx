"use client";

import { Binary, Copy, ArrowDownUp } from "lucide-react";
import { useState, useMemo } from "react";

export default function AsciiBinaryConverter() {
    const [input, setInput] = useState("");
    const [mode, setMode] = useState<"TextToBinary" | "BinaryToText">("TextToBinary");

    const result = useMemo(() => {
        try {
            if (!input) return "";

            if (mode === "TextToBinary") {
                return Array.from(input)
                    .map(char => char.charCodeAt(0).toString(2).padStart(8, '0'))
                    .join(' ');
            } else {
                return input
                    .trim()
                    .split(/\s+/)
                    .map(bin => String.fromCharCode(parseInt(bin, 2)))
                    .join('');
            }
        } catch (e) {
            return "Invalid format";
        }
    }, [input, mode]);

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Text to ASCII binary
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert ASCII text characters to binary arrays and vice-versa
                </p>
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {mode === "TextToBinary" ? "ASCII Text Input" : "Binary Input"}
                    </span>
                    <button
                        onClick={() => {
                            setMode(mode === "TextToBinary" ? "BinaryToText" : "TextToBinary");
                            setInput(result !== "Invalid format" ? result : "");
                        }}
                        className="flex items-center gap-2 text-sm text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 px-3 py-1.5 rounded-lg transition-colors font-medium"
                    >
                        <ArrowDownUp className="h-4 w-4" /> Switch Mode
                    </button>
                </div>

                <div className="relative group">
                    <Binary className="absolute left-4 top-6 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === "TextToBinary" ? "Enter text to convert to binary..." : "Enter binary (e.g. 01101000 01101001)..."}
                        className="w-full h-32 rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-4 pt-4 pb-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-mono text-sm resize-none placeholder:text-zinc-400 placeholder:font-sans"
                    />
                </div>

                <div className="flex items-center justify-between mt-2">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">Output</span>
                    {result && result !== "Invalid format" && (
                        <button
                            onClick={() => navigator.clipboard.writeText(result)}
                            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-sky-600 dark:text-zinc-400 dark:hover:text-sky-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <Copy className="h-4 w-4" /> Copy result
                        </button>
                    )}
                </div>

                <div className={`w-full min-h-[160px] rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#151515] p-5 font-mono text-sm leading-relaxed whitespace-pre-wrap break-all shadow-inner ${result === "Invalid format" ? 'text-red-500' : 'text-zinc-800 dark:text-zinc-200'}`}>
                    {result || <span className="text-zinc-400 select-none font-sans">Output will appear here...</span>}
                </div>
            </div>
        </div>
    );
}
