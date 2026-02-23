"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import Image from "next/image";

const navLinks = [
    { label: "Felsefe", href: "#bilim" },
    { label: "Teknoloji", href: "#bilim" },
    { label: "Koleksiyonlar", href: "#koleksiyonlar" },
    { label: "Kurumsal", href: "#iletisim" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "bg-[#FAF8F5]/95 backdrop-blur-xl shadow-sm shadow-stone-200/80 border-b border-stone-200/60"
                : "bg-transparent"
                }`}>
                <div className="max-w-7xl mx-auto px-6 flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <Image src="/mainlogo.png" alt="Orpedox Logo" width={120} height={32} className="h-8 w-auto" priority />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <a key={link.label} href={link.href}
                                className="px-4 py-2 text-sm font-medium text-stone-600 hover:text-brand-navy rounded-lg hover:bg-stone-100/70 transition-all">
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <a href="/OrpedoxCatalog.pdf" download="OrpedoxCatalog.pdf"
                            className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-full shadow-md shadow-amber-600/20 transition-all">
                            <Download className="h-3.5 w-3.5" />
                            Katalog
                        </a>
                    </div>

                    {/* Mobile hamburger - 44px tap target */}
                    <button className="md:hidden text-stone-800 p-3 -mr-2 rounded-lg" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </header>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="fixed inset-x-0 top-16 z-40 bg-[#FAF8F5] border-b border-stone-200 shadow-lg md:hidden px-6 pb-6"
                    >
                        {navLinks.map((link) => (
                            <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                                className="block py-3 text-stone-700 font-medium border-b border-stone-100 last:border-0">
                                {link.label}
                            </a>
                        ))}
                        <a href="#iletisim" onClick={() => setMenuOpen(false)}
                            className="mt-4 block w-full text-center py-3 bg-amber-600 text-white font-semibold rounded-xl">
                            Teklif Al
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
