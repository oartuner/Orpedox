"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft, ChevronRight, Download,
    ShieldCheck, Star, ShoppingCart, Ruler
} from "lucide-react";
import { categories, type Product } from "./data";

// ── Product Card ─────────────────────────────────────────────
function ProductCard({
    product,
    index,
}: {
    product: Product;
    index: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="group bg-white border border-stone-200 rounded-2xl overflow-hidden hover:border-amber-400 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 flex flex-col"
        >
            {/* Image */}
            <div className="h-56 bg-[#FAF8F5] relative overflow-hidden flex items-center justify-center p-6 border-b border-stone-100">
                <div className="absolute inset-0 bg-stone-50 group-hover:bg-amber-50/50 transition-colors duration-500" />
                <div className="relative z-10 w-full h-full group-hover:scale-110 transition-transform duration-500">
                    <Image
                        src={`/products/${product.code}.webp`}
                        alt={product.name}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 50vw"
                    />
                </div>
            </div>

            {/* Content & Action */}
            <div className="p-5 flex flex-col flex-grow justify-between gap-4">
                <div>
                    <div className="flex items-start justify-between mb-2">
                        <h3 className="font-display text-xl text-brand-navy leading-tight">{product.name}</h3>
                        <span className="text-[11px] font-bold text-stone-500 bg-stone-100 px-2 py-1 rounded-md shrink-0">
                            {product.code}
                        </span>
                    </div>
                    <ul className="text-xs text-stone-500 mb-3 space-y-1 list-disc list-inside">
                        {product.features.slice(0, 3).map((feature, i) => (
                            <li key={i}>{feature}</li>
                        ))}
                    </ul>
                    {product.sizes && product.sizes.length > 0 && (
                        <div className="flex flex-col gap-1.5 mt-auto">
                            <h4 className="text-[10px] font-bold uppercase tracking-wider text-stone-400 flex items-center gap-1">
                                <Ruler className="w-3 h-3" /> Boyutlar
                            </h4>
                            <div className="flex flex-wrap gap-1.5">
                                {product.sizes.map((s) => (
                                    <span key={s.code} className="bg-stone-50 border border-stone-200 text-stone-600 text-[10px] font-medium px-2 py-0.5 rounded-md">
                                        {s.dim}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <a
                    href="/#iletisim"
                    className="w-full flex items-center justify-center gap-2 py-2.5 bg-brand-navy hover:bg-amber-500 text-white font-semibold rounded-xl text-sm transition-colors group-hover:shadow-md"
                >
                    Teklif Al
                </a>
            </div>
        </motion.div>
    );
}

// ── Page ─────────────────────────────────────────────────────
export default function MedikalPage() {
    const [activeCatId, setActiveCatId] = useState(categories[0].id);

    const activeCategory = categories.find((c) => c.id === activeCatId)!;
    const totalProducts = categories.reduce((acc, c) => acc + c.products.length, 0);

    return (
        <main className="min-h-screen bg-[#FAF8F5]">
            {/* ── Page Hero ── */}
            <section className="relative pt-24 pb-8 md:pt-32 md:pb-12 overflow-hidden border-b border-stone-200 bg-white">
                <div className="max-w-7xl mx-auto px-6 relative">
                    {/* Breadcrumb */}
                    <div className="flex items-center gap-2 text-sm text-stone-400 mb-6">
                        <Link href="/" className="flex items-center gap-1.5 hover:text-brand-navy transition-colors font-medium">
                            <ArrowLeft className="w-4 h-4" />
                            Ana Sayfa
                        </Link>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-300" />
                        <span className="text-stone-600 font-medium">Kurumsal Medikal Koleksiyon</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 mb-2">• B2B Katalog</p>
                            <h1 className="font-display text-4xl md:text-5xl text-brand-navy mb-3 leading-tight">
                                Medikal <em className="not-italic text-amber-500">Koleksiyon.</em>
                            </h1>
                            <p className="text-stone-500 text-base max-w-lg leading-relaxed">
                                Kurumsal iş ortaklarımız için hazırlanan {totalProducts}+ medikal ürün listesi. Toplu siparişleriniz için hızlıca talep oluşturabilirsiniz.
                            </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                            <div className="hidden sm:flex gap-2">
                                {["CE", "ISO 9001", "TSE"].map((b) => (
                                    <span key={b} className="flex items-center gap-1 px-2.5 py-1.5 bg-stone-50 border border-stone-200 rounded-full text-xs font-bold text-stone-500">
                                        <ShieldCheck className="w-3 h-3 text-amber-500" />
                                        {b}
                                    </span>
                                ))}
                            </div>
                            <a
                                href="/OrpedoxCatalog.pdf"
                                download
                                className="flex items-center gap-2 px-5 py-3 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-full text-sm shadow-md transition-all hover:-translate-y-0.5"
                            >
                                <Download className="w-4 h-4" />
                                Kataloğu İndir
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── Main Content ── */}
            <div className="max-w-7xl mx-auto px-6 py-8">

                {/* ── Horizontal Category Filter ── */}
                <div className="mb-10 pb-2 overflow-x-auto no-scrollbar flex gap-2 border-b border-stone-200">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCatId(cat.id)}
                            className={`flex items-center gap-2 px-4 py-3 rounded-t-xl border-b-2 transition-all whitespace-nowrap ${activeCatId === cat.id
                                ? "border-amber-500 text-brand-navy bg-white shadow-sm"
                                : "border-transparent text-stone-500 hover:text-brand-navy hover:bg-stone-50"
                                }`}
                        >
                            <span className="text-lg">{cat.icon}</span>
                            <span className="font-semibold text-sm">{cat.label}</span>
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${activeCatId === cat.id ? "bg-amber-100 text-amber-700" : "bg-stone-100 text-stone-400"
                                }`}>
                                {cat.products.length}
                            </span>
                        </button>
                    ))}
                </div>

                {/* ── Product Grid ── */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="font-display text-2xl text-brand-navy flex items-center gap-3">
                        {activeCategory.icon} {activeCategory.label}
                    </h2>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCatId}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
                    >
                        {activeCategory.products.map((product, i) => (
                            <ProductCard
                                key={product.code}
                                product={product}
                                index={i}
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
                    className="mt-16 bg-brand-navy rounded-2xl p-6 sm:p-8 relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/4" />
                    <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
                        <div>
                            <p className="text-amber-400 text-xs font-bold uppercase tracking-[0.15em] mb-2">Özel Proje & Toplu Sipariş</p>
                            <h3 className="font-display text-2xl text-white mb-2">Büyük hacimli siparişleriniz için bize ulaşın</h3>
                            <p className="text-stone-400 text-sm">Hastane, klinik, otel ve perakende mağaza projeleriniz için özel fiyatlandırma ve üretim seçenekleri.</p>
                        </div>
                        <div className="flex gap-3 shrink-0 justify-center w-full md:w-auto mt-4 md:mt-0">
                            <a href="/#iletisim" className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-white font-semibold rounded-xl text-sm transition-all shadow-lg shadow-amber-500/20">
                                <Star className="w-4 h-4" />
                                Kurumsal İletişim
                            </a>
                        </div>
                    </div>
                </motion.div>

            </div>
        </main>
    );
}
