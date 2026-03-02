"use client";

import { Plane, Copy, ArrowDownUp } from "lucide-react";
import { useState, useMemo } from "react";

const natoMap: Record<string, string> = {
    a: "Alpha", b: "Bravo", c: "Charlie", d: "Delta", e: "Echo", f: "Foxtrot",
    g: "Golf", h: "Hotel", i: "India", j: "Juliett", k: "Kilo", l: "Lima",
    m: "Mike", n: "November", o: "Oscar", p: "Papa", q: "Quebec", r: "Romeo",
    s: "Sierra", t: "Tango", u: "Uniform", v: "Victor", w: "Whiskey", x: "X-ray",
    y: "Yankee", z: "Zulu", "0": "Zero", "1": "One", "2": "Two", "3": "Three",
    "4": "Four", "5": "Five", "6": "Six", "7": "Seven", "8": "Eight", "9": "Nine"
};

const reverseNatoMap = Object.entries(natoMap).reduce((acc, [key, val]) => {
    acc[val.toLowerCase()] = key;
    return acc;
}, {} as Record<string, string>);

export default function NatoAlphabetConverter() {
    const [input, setInput] = useState("");
    const [mode, setMode] = useState<"TextToNATO" | "NATOToText">("TextToNATO");

    const result = useMemo(() => {
        if (!input) return "";

        if (mode === "TextToNATO") {
            return input
                .toLowerCase()
                .split("")
                .map(char => natoMap[char] || char)
                .join(" ");
        } else {
            return input
                .toLowerCase()
                .split(/[\s-]+/)
                .map(word => reverseNatoMap[word] || word)
                .join("");
        }
    }, [input, mode]);

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    NATO alphabet converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert standard text into NATO phonetic alphabet and vice-versa
                </p>
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                        {mode === "TextToNATO" ? "Standard Text Input" : "NATO Alphabet Input"}
                    </span>
                    <button
                        onClick={() => {
                            setMode(mode === "TextToNATO" ? "NATOToText" : "TextToNATO");
                            setInput(result);
                        }}
                        className="flex items-center gap-2 text-sm text-sky-600 dark:text-sky-400 hover:bg-sky-50 dark:hover:bg-sky-500/10 px-3 py-1.5 rounded-lg transition-colors font-medium"
                    >
                        <ArrowDownUp className="h-4 w-4" /> Switch Mode
                    </button>
                </div>

                <div className="relative group">
                    <Plane className="absolute left-4 top-6 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={mode === "TextToNATO" ? "Enter text..." : "Enter NATO phonetic words separated by spaces..."}
                        className="w-full h-32 rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-4 pt-4 pb-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-medium resize-none placeholder:text-zinc-400"
                    />
                </div>

                <div className="flex items-center justify-between mt-2">
                    <span className="font-semibold text-zinc-700 dark:text-zinc-300">Output</span>
                    {result && (
                        <button
                            onClick={() => navigator.clipboard.writeText(result)}
                            className="flex items-center gap-2 text-sm text-zinc-500 hover:text-sky-600 dark:text-zinc-400 dark:hover:text-sky-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 px-3 py-1.5 rounded-lg transition-colors"
                        >
                            <Copy className="h-4 w-4" /> Copy result
                        </button>
                    )}
                </div>

                <div className="w-full min-h-[160px] rounded-2xl border-2 border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#151515] p-5 text-zinc-800 dark:text-zinc-200 text-lg leading-relaxed whitespace-pre-wrap break-all shadow-inner">
                    {result || <span className="text-zinc-400 text-sm font-sans select-none">Output will appear here...</span>}
                </div>
            </div>
        </div>
    );
}
