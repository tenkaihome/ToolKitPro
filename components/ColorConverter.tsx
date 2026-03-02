"use client";

import { Palette, Copy } from "lucide-react";
import { useState, useEffect } from "react";

// Helper utilities for basic color conversion
const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + [r, g, b].map(x => {
        const hex = x.toString(16);
        return hex.length === 1 ? "0" + hex : hex;
    }).join("");
};

const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
};

// Simplified HSL conversion for demonstration
const rgbToHsl = (r: number, g: number, b: number) => {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;
    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }
    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
};

export default function ColorConverter() {
    const [color, setColor] = useState("#4f46e5");
    const [rgb, setRgb] = useState("rgb(79, 70, 229)");
    const [hsl, setHsl] = useState("hsl(243, 76%, 59%)");

    useEffect(() => {
        try {
            if (/^#[0-9A-F]{6}$/i.test(color)) {
                const parsed = hexToRgb(color);
                if (parsed) {
                    setRgb(`rgb(${parsed.r}, ${parsed.g}, ${parsed.b})`);
                    setHsl(rgbToHsl(parsed.r, parsed.g, parsed.b));
                }
            }
        } catch (e) { }
    }, [color]);

    const copyFormat = (val: string) => {
        navigator.clipboard.writeText(val);
    };

    return (
        <div className="mx-auto max-w-4xl pt-8">
            <div className="mb-10 text-center sm:text-left animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-cyan-600 drop-shadow-sm mb-3">
                    Color converter
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400 font-medium">
                    Convert color codes to various formats
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 mb-8">
                <div className="flex-1">
                    <div className="relative group mb-6">
                        <Palette className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-sky-400 group-focus-within:text-sky-600 transition-colors" />
                        <input
                            type="text"
                            value={color}
                            onChange={(e) => setColor(e.target.value)}
                            placeholder="#FFFFFF"
                            className="w-full rounded-2xl border-2 border-zinc-200 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm pl-12 pr-12 py-4 text-slate-900 outline-none focus:border-sky-500 focus:bg-white dark:border-zinc-800 dark:text-zinc-100 dark:focus:border-sky-500 dark:focus:bg-slate-900 transition-all font-mono font-medium placeholder:text-zinc-400 uppercase"
                        />
                        <input
                            type="color"
                            value={/^#[0-9A-F]{6}$/i.test(color) ? color : "#000000"}
                            onChange={(e) => setColor(e.target.value.toUpperCase())}
                            className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full border-0 p-0 cursor-pointer overflow-hidden"
                        />
                    </div>
                </div>

                <div className="w-full md:w-32 h-32 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-inner flex-shrink-0" style={{ backgroundColor: /^#[0-9A-F]{6}$/i.test(color) ? color : "transparent" }} />
            </div>

            <div className="space-y-3 relative z-10">
                {[
                    { label: "HEX", value: color.toUpperCase() },
                    { label: "RGB", value: rgb },
                    { label: "HSL", value: hsl }
                ].map((fmt, idx) => (
                    <div
                        key={idx}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 rounded-2xl bg-white dark:bg-slate-900 p-2 pl-4 sm:pl-6 shadow-sm border border-zinc-200 dark:border-zinc-800 hover:border-sky-300 dark:hover:border-sky-700/50 hover:shadow-md transition-all overflow-hidden animate-in zoom-in-95 duration-300"
                        style={{ animationDelay: `${idx * 50}ms`, animationFillMode: 'both' }}
                    >
                        <span className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 whitespace-nowrap min-w-[80px] tracking-wide uppercase">
                            {fmt.label}
                        </span>
                        <div className="flex-1 flex items-center bg-zinc-50 dark:bg-black/50 rounded-xl px-4 py-3 sm:py-2 border border-zinc-100 dark:border-zinc-800/80 group-hover:bg-sky-50/50 dark:group-hover:bg-sky-900/10 transition-colors">
                            <span className="font-mono text-sm break-all text-zinc-800 dark:text-zinc-200">
                                {fmt.value}
                            </span>
                        </div>
                        <button
                            onClick={() => copyFormat(fmt.value)}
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
