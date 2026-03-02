import { Heart, Search, Menu, Home, Palette, Moon, Sun } from "lucide-react";

interface TopbarProps {
    onToggleSidebar: () => void;
    onOpenDonate: () => void;
}

export default function Topbar({ onToggleSidebar, onOpenDonate }: TopbarProps) {
    // Simple theme toggle for demo purposes
    const toggleTheme = () => {
        document.documentElement.classList.toggle('dark');
    };

    return (
        <header className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-[#0d1117]/80 backdrop-blur-md px-4 py-3 sticky top-0 z-20">
            <div className="flex items-center gap-4">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 text-zinc-500 hover:bg-zinc-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 rounded-lg transition-colors"
                >
                    <Menu className="h-5 w-5" />
                </button>

                <div className="hidden sm:flex items-center gap-2">
                    <button className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                        <Home className="h-5 w-5" />
                    </button>
                    <button className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                        <Palette className="h-5 w-5" />
                    </button>
                </div>

                <div className="relative group sm:ml-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full sm:w-64 md:w-80 lg:w-96 rounded-lg border border-zinc-200 bg-zinc-50 pl-10 pr-16 py-2 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 dark:border-zinc-800 dark:bg-slate-900 dark:text-zinc-100 focus:dark:border-sky-500 transition-all placeholder:text-zinc-500"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                        <kbd className="hidden sm:inline-block rounded bg-zinc-100 px-1.5 py-0.5 text-xs font-mono text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 shadow-sm">
                            Ctrl+K
                        </kbd>
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <select className="hidden sm:block rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm text-slate-900 outline-none focus:border-sky-500 dark:border-zinc-800 dark:bg-slate-900 dark:text-zinc-100 cursor-pointer appearance-none pr-8 bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%239CA3AF%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E')] bg-[length:0.65em_auto] bg-[right_0.75rem_center] bg-no-repeat">
                    <option>English</option>
                </select>

                <button
                    onClick={toggleTheme}
                    className="p-2 text-zinc-500 hover:bg-zinc-100 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-50 rounded-lg transition-colors"
                    aria-label="Toggle theme"
                >
                    <Sun className="h-5 w-5 hidden dark:block" />
                    <Moon className="h-5 w-5 block dark:hidden" />
                </button>

                <button
                    onClick={onOpenDonate}
                    className="flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:shadow-md hover:scale-105 active:scale-95 whitespace-nowrap"
                >
                    Buy me a coffee <Heart className="h-4 w-4 fill-current" />
                </button>
            </div>
        </header>
    );
}
