"use client";

import { WholeWord, Copy } from "lucide-react";
import { useState, useEffect } from "react";

const romanToInt = (s: string) => {
    const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let res = 0;
    for (let i = 0; i < s.length; i++) {
        const curr = map[s[i]];
        const next = map[s[i + 1]];
        if (curr < next) {
            res += next - curr;
            i++;
        } else {
            res += curr;
        }
    }
    return isNaN(res) ? null : res;
};

const intToRoman = (num: number) => {
    if (num <= 0 || num > 3999) return "Out of range (1-3999)";
    const map: [number, string][] = [
        [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
        [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
        [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]
    ];
    let res = "";
    for (const [val, str] of map) {
        while (num >= val) {
            res += str;
            num -= val;
        }
    }
    return res;
};

export default function RomanNumeralConverter() {
    const [inputValue, setInputValue] = useState("");
    const [result, setResult] = useState<{ type: string; value: string }>({ type: "", value: "" });

    useEffect(() => {
        if (!inputValue) {
            setResult({ type: "", value: "" });
            return;
        }

        const upperInput = inputValue.trim().toUpperCase();

        // Check if input is a number
        if (/^\d+$/.test(upperInput)) {
            setResult({
                type: "Roman Numeral",
                value: intToRoman(parseInt(upperInput, 10))
            });
        }
        // Check if input is a roman numeral
        else if (/^[IVXLCDM]+$/.test(upperInput)) {
            const num = romanToInt(upperInput);
            setResult({
                type: "Integer (Arabic)",
                value: num !== null ? num.toString() : "Invalid"
            });
        }
        else {
            setResult({ type: "Error", value: "Invalid Input" });
        }
    }, [inputValue]);

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Roman numeral converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert numbers to Roman numerals and vice-versa
                </p>
            </div>

            <div className="flex flex-col gap-4 mb-8">
                <div className="relative group">
                    <WholeWord className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Enter Arabic (e.g., 2026) or Roman (e.g., MMXXVI)"
                        className="w-full rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-4 py-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-medium placeholder:text-zinc-400"
                    />
                </div>
            </div>

            {result.type && (
                <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 rounded-2xl bg-white dark:bg-slate-900 p-2 pl-4 sm:pl-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-sky-300 dark:hover:border-sky-700/50 transition-all overflow-hidden animate-in zoom-in-95 duration-300">
                    <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 whitespace-nowrap min-w-[160px] tracking-wide uppercase">
                        {result.type}
                    </span>
                    <div className="flex-1 flex items-center bg-zinc-50 dark:bg-black/50 rounded-xl px-4 py-3 sm:py-2 border border-zinc-100 dark:border-zinc-800/80">
                        <span className={`font-mono text-lg break-all ${result.value === "Invalid Input" ? 'text-red-500' : 'text-zinc-800 dark:text-zinc-200'}`}>
                            {result.value}
                        </span>
                    </div>
                    <button
                        onClick={() => navigator.clipboard.writeText(result.value)}
                        className="hidden sm:flex mx-2 p-2.5 text-zinc-400 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-500/20 rounded-xl transition-all"
                    >
                        <Copy className="h-4 w-4" />
                    </button>
                </div>
            )}
        </div>
    );
}
