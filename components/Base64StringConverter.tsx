"use client";

import { KeyRound, Copy, ArrowDownUp } from "lucide-react";
import { useState, useEffect } from "react";

export default function Base64StringConverter() {
    const [input, setInput] = useState("");
    const [mode, setMode] = useState<"Encode" | "Decode">("Encode");
    const [output, setOutput] = useState("");

    useEffect(() => {
        try {
            if (!input) {
                setOutput("");
                return;
            }
            if (mode === "Encode") {
                // btoa for encoding strings to base64
                // use unescape encodeURIComponent to support UTF-8
                setOutput(btoa(unescape(encodeURIComponent(input))));
            } else {
                // atob for decoding
                setOutput(decodeURIComponent(escape(atob(input))));
            }
        } catch (e) {
            setOutput("Invalid Input");
        }
    }, [input, mode]);

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Base64 string encoder/decoder
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Easily encode and decode strings to/from Base64
                </p>
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {mode === "Encode" ? "String Input" : "Base64 Input"}
                    </span>
                    <button
                        onClick={() => {
                            setMode(mode === "Encode" ? "Decode" : "Encode");
                            setInput(output !== "Invalid Input" ? output : "");
                        }}
                        className="flex items-center gap-2 text-sm text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 px-3 py-1.5 rounded-lg transition-colors font-medium"
                    >
                        <ArrowDownUp className="h-4 w-4" /> Switch Mode
                    </button>
                </div>

                <div className="relative group">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === "Encode" ? "Enter text here to encode..." : "Enter Base64 here to decode..."}
                        className="w-full h-40 rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-mono text-sm resize-none placeholder:text-zinc-400 placeholder:font-sans"
                    />
                </div>

                <div className="flex items-center justify-between mt-2">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {mode === "Encode" ? "Base64 Output" : "String Output"}
                    </span>
                    {output && output !== "Invalid Input" && (
                        <button
                            onClick={() => navigator.clipboard.writeText(output)}
                            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-sky-600 dark:text-zinc-400 dark:hover:text-sky-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <Copy className="h-4 w-4" /> Copy result
                        </button>
                    )}
                </div>

                <div className={`w-full min-h-[160px] rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#151515] p-4 text-sm font-mono whitespace-pre-wrap break-all ${output === "Invalid Input" ? 'text-red-500' : 'text-zinc-800 dark:text-zinc-200'}`}>
                    {output || <span className="text-zinc-400 select-none">Output will appear here...</span>}
                </div>
            </div>
        </div>
    );
}
