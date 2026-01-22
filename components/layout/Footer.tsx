import Link from "next/link";
import { Globe, Share2, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-brand-neutral text-white/80 py-20 px-4 font-sans">
            <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="flex items-center gap-3 mb-6 hover:opacity-80 transition-opacity fit-content block">
                        <div className="text-brand-secondary">
                            <svg
                                className="size-6"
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
                        <h2 className="text-xl font-bold font-serif italic text-white">
                            Rent Express
                        </h2>
                    </Link>
                    <p className="text-sm leading-relaxed mb-6">
                        Redefining luxury rentals for the digital age. Fast, seamless, and
                        high-fidelity leasing.
                    </p>
                    <div className="flex gap-4">
                        <span className="cursor-pointer hover:text-brand-secondary">
                            <Globe size={20} />
                        </span>
                        <span className="cursor-pointer hover:text-brand-secondary">
                            <Share2 size={20} />
                        </span>
                        <span className="cursor-pointer hover:text-brand-secondary">
                            <Mail size={20} />
                        </span>
                    </div>
                </div>
                <div>
                    <h5 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
                        Company
                    </h5>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Careers
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Press
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Journal
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h5 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
                        Support
                    </h5>
                    <ul className="space-y-4 text-sm">
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Help Center
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Leasing Terms
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Privacy Policy
                            </Link>
                        </li>
                        <li>
                            <Link href="#" className="hover:text-white transition-colors">
                                Contact
                            </Link>
                        </li>
                    </ul>
                </div>
                <div>
                    <h5 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">
                        Newsletter
                    </h5>
                    <p className="text-xs mb-4">
                        Stay updated with latest listings and trends.
                    </p>
                    <div className="flex flex-col gap-3">
                        <input
                            className="bg-white/10 border-none rounded text-sm px-4 py-3 focus:ring-1 focus:ring-brand-secondary placeholder:text-white/30 text-white outline-none"
                            placeholder="Email Address"
                            type="email"
                        />
                        <button className="bg-brand-secondary text-white py-3 rounded text-sm font-bold uppercase tracking-widest hover:brightness-110 cursor-pointer">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>
            <div className="max-w-[1200px] mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs">
                <p>© 2024 Rent Express Platform. All rights reserved.</p>
                <div className="flex gap-8 mt-4 md:mt-0">
                    <Link href="#">Sitemap</Link>
                    <Link href="#">Cookies</Link>
                    <Link href="#">Security</Link>
                </div>
            </div>
        </footer>
    );
}
