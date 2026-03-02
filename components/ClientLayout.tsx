
"use client";
import { ReactNode, useState } from "react";
import Topbar from "./Topbar";
import DonateModal from "./DonateModal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarClock, ArrowRightLeft, WholeWord, KeyRound, FileKey, Palette, Type, Plane, Binary, Globe2, Heart } from "lucide-react";

export default function ClientLayout({ children }: { children: ReactNode }) {
  const [isDonateOpen, setDonateOpen] = useState(false);
  const pathname = usePathname();
  const tools = [
    { title: "DateTime", icon: CalendarClock, href: "/" },
    { title: "Base Conv", icon: ArrowRightLeft, href: "/integer-base-converter" },
    { title: "Roman", icon: WholeWord, href: "/roman-numeral-converter" },
    { title: "Base64", icon: KeyRound, href: "/base64-string-converter" },
    { title: "Color", icon: Palette, href: "/color-converter" },
    { title: "Case", icon: Type, href: "/case-converter" },
    { title: "NATO", icon: Plane, href: "/nato-alphabet" },
    { title: "ASCII", icon: Binary, href: "/ascii-binary" },
    { title: "Unicode", icon: Globe2, href: "/text-to-unicode" },
  ];
  return (
    <div className="flex h-screen w-full bg-zinc-50 dark:bg-[#0a0a0a] flex-col">
      <main className="flex-1 overflow-hidden flex">
        <div className="w-24 border-r border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex flex-col gap-4 py-6 items-center overflow-y-auto">
          <div className="h-12 w-12 bg-sky-500 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg mb-4 cursor-pointer hover:scale-105 transition-transform"><span className="opacity-90 tracking-tighter">TO</span></div>
          {tools.map((t, idx) => (
            <Link key={idx} href={t.href} className={`p-3 rounded-xl transition-all group relative ${pathname === t.href ? 'bg-sky-100 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400' : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 focus:outline-none'}`}>
              <t.icon className="h-6 w-6" />
              <div className="absolute left-full ml-3 px-2 py-1 bg-zinc-800 text-white text-xs rounded opacity-0 pointer-events-none group-hover:opacity-100 whitespace-nowrap z-50">{t.title}</div>
            </Link>
          ))}
        </div>
        <div className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-5xl mx-auto">{children}</div>
        </div>
      </main>
      <div className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-3 flex justify-between items-center shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <span className="font-semibold text-zinc-600 dark:text-zinc-400">© 2026 ToolKit Pro</span>
        <button onClick={() => setDonateOpen(true)} className="flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white shadow-xl shadow-emerald-500/30 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-500/40 animate-pulse">
          Buy me a coffee <Heart className="h-5 w-5 fill-current" />
        </button>
      </div>
      <DonateModal isOpen={isDonateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}
