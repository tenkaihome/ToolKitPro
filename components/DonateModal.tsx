"use client";

import { X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface DonateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DonateModal({ isOpen, onClose }: DonateModalProps) {
    if (!isOpen) return null;

    const donateLink = "https://buymeacoffee.com/0xejebduoo";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
            <div className="relative w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900 border border-zinc-200 dark:border-zinc-800 animate-in fade-in zoom-in duration-200">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 rounded-full p-1 text-zinc-500 hover:bg-zinc-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="flex flex-col items-center text-center">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-zinc-50 mb-2">Buy Me a Coffee</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                        If you find these tools helpful, consider supporting the development!
                    </p>

                    <div className="rounded-xl bg-white p-4 shadow-sm border border-zinc-200 mb-6">
                        <QRCodeSVG value={donateLink} size={180} level={"H"} />
                    </div>

                    <a
                        href={donateLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-full bg-sky-600 px-4 py-3 text-sm font-medium text-white shadow-md hover:bg-sky-700 transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                    >
                        Go to Donate Page
                    </a>
                </div>
            </div>
        </div>
    );
}
