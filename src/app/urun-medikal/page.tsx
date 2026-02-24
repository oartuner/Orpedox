"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft, ChevronRight, X, Download,
    Ruler, Layers, ShieldCheck, Star, ChevronDown
} from "lucide-react";
import { categories, type Product, type Category } from "./data";

// ── Modal ────────────────────────────────────────────────────
function ProductModal({
    product,
    category,
    onClose,
}: {
    product: Product;
    category: Category;
    onClose: () => void;
}) {
    useEffect(() => {
        document.body.style.overflow = "hidden";
        return () => { document.body.style.overflow = ""; };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
            <div
                className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm cursor-pointer"
                onClick={onClose}
            />
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
                {/* Close */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 bg-white/80 backdrop-blur-md hover:bg-stone-100 text-stone-600 rounded-full transition-colors shadow-sm"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Image */}
                <div className="w-full md:w-2/5 bg-[#FAF8F5] relative p-8 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-100 min-h-[260px]">
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                        <span className="text-[100px] font-black text-brand-navy/[0.04] -rotate-12 whitespace-nowrap">
                            {product.sizes[0].code}
                        </span>
                    </div>
                    <div className="relative w-full max-w-xs aspect-square z-10 drop-shadow-2xl mix-blend-darken">
                        <Image
                            src={`/products/${product.code}.webp`}
                            alt={product.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 40vw"
                        />
                    </div>
                    {/* Category pill */}
                    <div className="absolute top-4 left-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-700 px-2.5 py-1 rounded-md">
                            {category.icon} {category.label}
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <span className="text-stone-400 font-semibold text-sm">{product.type}</span>
                        </div>
                        <h2 className="font-display text-3xl md:text-4xl text-brand-navy mb-1">{product.name}</h2>
                        <div className="w-10 h-0.5 bg-amber-400 rounded-full mb-4 mt-2" />
                        <p className="text-stone-600 text-sm leading-relaxed mb-5">{product.desc}</p>

                        {/* Features */}
                        <div className="mb-5">
                            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-stone-400 mb-2">Özellikler</h4>
                            <div className="flex flex-wrap gap-1.5">
                                {product.features.map((f) => (
                                    <span
                                        key={f}
                                        className="bg-stone-50 border border-stone-200 text-stone-600 text-xs font-medium px-2.5 py-1 rounded-lg"
                                    >
                                        {f}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Sizes */}
                        <div className="bg-stone-50 rounded-xl border border-stone-100 p-4 mb-5">
                            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-stone-400 mb-3 flex items-center gap-1.5">
                                <Ruler className="w-3.5 h-3.5" /> Boyut Seçenekleri
                            </h4>
                            <div className="space-y-2">
                                {product.sizes.map((s) => (
                                    <div key={s.code} className="flex justify-between items-center text-sm">
                                        <span className="font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded text-xs">{s.code}</span>
                                        <span className="text-stone-700 font-medium">{s.dim}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Material */}
                        <div className="flex items-center gap-2 text-xs text-stone-500 mb-6">
                            <Layers className="w-3.5 h-3.5 text-amber-400" />
                            <span>Malzeme:</span>
                            <span className="font-semibold text-stone-700">{product.material}</span>
                        </div>
                    </div>

                    <a
                        href="/#iletisim"
                        onClick={onClose}
                        className="w-full bg-brand-navy hover:bg-brand-navy-light text-white font-semibold py-3.5 rounded-xl transition-colors shadow-lg shadow-brand-navy/20 text-center block"
                    >
                        Teklif Al
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
}

// ── Product Card ─────────────────────────────────────────────
function ProductCard({
    product,
    category,
    index,
    onOpen,
}: {
    product: Product;
    category: Category;
    index: number;
    onOpen: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            onClick={onOpen}
            className="group bg-[#FAF8F5] border border-stone-200 rounded-2xl overflow-hidden hover:shadow-lg hover:shadow-stone-200/60 hover:border-amber-200 transition-all duration-300 flex flex-col cursor-pointer"
        >
            {/* Image */}
            <div className="h-44 bg-white relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-stone-50 group-hover:bg-amber-50/30 transition-colors duration-500" />
                <div className="relative z-10 w-full h-full group-hover:scale-105 transition-transform duration-700">
                    <Image
                        src={`/products/${product.code}.webp`}
                        alt={product.name}
                        fill
                        className="object-contain p-6"
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />
                </div>
                {/* Sizes badge */}
                {product.sizes.length > 1 && (
                    <div className="absolute top-3 right-3 z-20 bg-white/90 border border-stone-100 text-stone-500 text-[10px] font-bold px-2 py-0.5 rounded-md">
                        {product.sizes.length} Beden
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4 bg-white border-t border-stone-100 flex flex-col flex-grow">
                <div className="flex items-start justify-between mb-1">
                    <h3 className="font-display text-lg text-brand-navy leading-tight">{product.name}</h3>
                    <span className="text-[10px] font-bold text-stone-400 bg-stone-100 px-1.5 py-0.5 rounded ml-2 shrink-0">
                        {product.code}
                    </span>
                </div>
                <p className="text-xs font-semibold text-stone-400 mb-2">{product.type}</p>
                <p className="text-[11px] text-stone-500 leading-relaxed flex-grow mb-3">
                    {product.desc}
                </p>
                <div className="flex items-center gap-2 text-xs text-stone-400">
                    <span className="w-1 h-1 rounded-full bg-amber-300 block" />
                    {product.sizes[0].dim}
                </div>
            </div>
        </motion.div>
    );
}

// ── Sidebar Category Item ─────────────────────────────────────
function SidebarItem({
    cat,
    active,
    onClick,
    count,
}: {
    cat: Category;
    active: boolean;
    onClick: () => void;
    count: number;
}) {
    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-3 py-2.5 rounded-xl transition-all flex items-center gap-2.5 group ${active
                ? "bg-brand-navy text-white shadow-md"
                : "text-stone-600 hover:bg-stone-100 hover:text-brand-navy"
                }`}
        >
            <span className="text-base">{cat.icon}</span>
            <span className="text-sm font-medium flex-1 leading-tight">{cat.label}</span>
            <span className={`text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center ${active
                ? "bg-white/20 text-white"
                : "bg-stone-200 text-stone-500 group-hover:bg-amber-100 group-hover:text-amber-700"
                }`}>
                {count}
            </span>
        </button>
    );
}

// ── Page ─────────────────────────────────────────────────────
export default function MedikalPage() {
    const [activeCatId, setActiveCatId] = useState(categories[0].id);
    const [selectedProduct, setSelectedProduct] = useState<{ product: Product; category: Category } | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);

    const activeCategory = categories.find((c) => c.id === activeCatId)!;

    function selectCategory(id: string) {
        setActiveCatId(id);
        setMobileOpen(false);
        contentRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }

    const totalProducts = categories.reduce((acc, c) => acc + c.products.length, 0);

    return (
        <>
            <main className="min-h-screen bg-[#FAF8F5]">

                {/* ── Page Hero ── */}
                <section className="relative pt-24 pb-10 md:pt-32 md:pb-12 overflow-hidden border-b border-stone-200">
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber-100/40 blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
                    <div className="max-w-7xl mx-auto px-6 relative">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-sm text-stone-400 mb-6">
                            <Link href="/" className="flex items-center gap-1.5 hover:text-brand-navy transition-colors font-medium">
                                <ArrowLeft className="w-4 h-4" />
                                Ana Sayfa
                            </Link>
                            <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
                            <span className="text-stone-600 font-medium">Medikal Yastıklar</span>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 mb-3">• Tam Koleksiyon</p>
                                <h1 className="font-display text-4xl md:text-5xl text-brand-navy mb-3 leading-tight">
                                    Medikal <em className="not-italic text-amber-500">Koleksiyon.</em>
                                </h1>
                                <p className="text-stone-500 text-base max-w-lg leading-relaxed">
                                    Klinik araştırmalarla geliştirilmiş {totalProducts}+ ürün. Kategoriye göre filtreleyin, detayları inceleyin.
                                </p>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                                <div className="flex gap-2">
                                    {["CE", "ISO 9001", "TSE"].map((b) => (
                                        <span key={b} className="flex items-center gap-1 px-2.5 py-1.5 bg-white border border-stone-200 rounded-full text-xs font-bold text-stone-500 shadow-sm">
                                            <ShieldCheck className="w-3 h-3 text-amber-400" />
                                            {b}
                                        </span>
                                    ))}
                                </div>
                                <a
                                    href="/OrpedoxCatalog.pdf"
                                    download
                                    className="flex items-center gap-2 px-4 py-2.5 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-full text-sm shadow-md transition-all hover:scale-105"
                                >
                                    <Download className="w-3.5 h-3.5" />
                                    Katalog
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Main Layout: Sidebar + Content ── */}
                <div className="max-w-7xl mx-auto px-6 py-10 flex gap-8 items-start">

                    {/* ── Left Sidebar ── */}
                    <aside className="w-64 shrink-0 hidden lg:block sticky top-24">
                        <div className="bg-white border border-stone-200 rounded-2xl p-3 shadow-sm">
                            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-stone-400 px-3 py-2">
                                Kategoriler
                            </p>
                            <nav className="space-y-0.5">
                                {categories.map((cat) => (
                                    <SidebarItem
                                        key={cat.id}
                                        cat={cat}
                                        active={cat.id === activeCatId}
                                        onClick={() => selectCategory(cat.id)}
                                        count={cat.products.length}
                                    />
                                ))}
                            </nav>

                            {/* Bottom CTA */}
                            <div className="mt-4 pt-4 border-t border-stone-100 px-1">
                                <a
                                    href="/#iletisim"
                                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl text-sm transition-all"
                                >
                                    <Star className="w-3.5 h-3.5" />
                                    Teklif Al
                                </a>
                            </div>
                        </div>
                    </aside>

                    {/* ── Mobile Category Picker ── */}
                    <div className="lg:hidden w-full mb-2">
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="w-full flex items-center justify-between px-4 py-3 bg-white border border-stone-200 rounded-xl shadow-sm text-sm font-semibold text-brand-navy"
                        >
                            <span>{activeCategory.icon} {activeCategory.label}</span>
                            <ChevronDown className={`w-4 h-4 transition-transform ${mobileOpen ? "rotate-180" : ""}`} />
                        </button>
                        <AnimatePresence>
                            {mobileOpen && (
                                <motion.div
                                    initial={{ opacity: 0, y: -8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -8 }}
                                    className="mt-2 bg-white border border-stone-200 rounded-xl shadow-lg p-2 space-y-0.5"
                                >
                                    {categories.map((cat) => (
                                        <SidebarItem
                                            key={cat.id}
                                            cat={cat}
                                            active={cat.id === activeCatId}
                                            onClick={() => selectCategory(cat.id)}
                                            count={cat.products.length}
                                        />
                                    ))}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* ── Right: Product Grid ── */}
                    <div className="flex-1 min-w-0" ref={contentRef}>
                        {/* Section header */}
                        <motion.div
                            key={activeCatId + "-header"}
                            initial={{ opacity: 0, x: 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3 }}
                            className="flex items-center justify-between mb-6"
                        >
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.15em] text-amber-600 mb-1">
                                    {activeCategory.icon} {activeCategory.label}
                                </p>
                                <h2 className="font-display text-2xl md:text-3xl text-brand-navy">
                                    {activeCategory.products.length} Ürün
                                </h2>
                            </div>
                        </motion.div>

                        {/* Grid */}
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeCatId}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"
                            >
                                {activeCategory.products.map((product, i) => (
                                    <ProductCard
                                        key={product.code}
                                        product={product}
                                        category={activeCategory}
                                        index={i}
                                        onOpen={() => setSelectedProduct({ product, category: activeCategory })}
                                    />
                                ))}
                            </motion.div>
                        </AnimatePresence>

                        {/* B2B Banner */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="mt-12 bg-brand-navy rounded-2xl p-6 relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4" />
                            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-amber-400 text-[10px] font-bold uppercase tracking-[0.15em] mb-1">Kurumsal Tedarik</p>
                                    <h3 className="font-display text-xl text-white">Toplu sipariş & B2B fiyatı için</h3>
                                    <p className="text-stone-400 text-xs mt-1">Hastane, klinik ve otel projeleri için özel fiyatlandırma</p>
                                </div>
                                <div className="flex gap-2 shrink-0">
                                    <a href="/#iletisim" className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-full text-sm transition-all">
                                        Teklif Al <ChevronRight className="w-3.5 h-3.5" />
                                    </a>
                                    <a href="/OrpedoxCatalog.pdf" download className="flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-full text-sm border border-white/20 transition-all">
                                        <Download className="w-3.5 h-3.5" /> Katalog
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            {/* Modal */}
            <AnimatePresence>
                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct.product}
                        category={selectedProduct.category}
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
