import Link from "next/link";
import { User, LogIn } from "lucide-react";

export function Navbar() {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-zinc-100 dark:border-white/10 px-4 md:px-20 lg:px-40 py-4 font-sans">
            <div className="max-w-[1200px] mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
                    <div className="text-brand-primary">
                        <svg
                            className="size-8"
                            fill="none"
                            viewBox="0 0 48 48"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                clipRule="evenodd"
                                d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z"
                                fill="currentColor"
                                fillRule="evenodd"
                            ></path>
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold tracking-tight font-serif italic text-brand-primary">
                        Rent Express
                    </h2>
                </Link>
                <nav className="hidden md:flex items-center gap-10">
                    <Link
                        href="#"
                        className="text-sm font-medium hover:text-brand-primary transition-colors text-brand-neutral"
                    >
                        Browse
                    </Link>
                    <Link
                        href="#"
                        className="text-sm font-medium hover:text-brand-primary transition-colors text-brand-neutral"
                    >
                        How it Works
                    </Link>
                    <Link
                        href="#"
                        className="text-sm font-medium hover:text-brand-primary transition-colors text-brand-neutral"
                    >
                        Owners
                    </Link>
                </nav>
                <div className="flex gap-4">
                    <Link href="/login">
                        <button className="bg-brand-primary text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-brand-primary/90 transition-all flex items-center gap-2 cursor-pointer shadow-sm">
                            Sign In
                        </button>
                    </Link>
                </div>
            </div>
        </header>
    );
}
