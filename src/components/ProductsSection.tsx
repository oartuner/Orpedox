"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Download, Wind, Thermometer, ShieldCheck, Heart } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import ProductModal from "./ProductModal";

// Real catalog data from extracted_texts.md
const products = [
    {
        code: "ORP-01",
        name: "AURLINE",
        type: "Visco Yastık",
        cat: "Boyun & Omurga",
        desc: "Özel kavisli tasarımı ile boyun boşluğunu doldurur, kırışıklıkları ve sabah şişkinliğini azaltır.",
        features: ["Ortopedik Form", "Anti-aging Etkisi", "Yüksek Yoğunluk"],
        size: "60 x 40 x 12/8 cm",
        icon: ShieldCheck,
    },
    {
        code: "ORP-15",
        name: "HELLA GEL",
        type: "Visco Yastık",
        cat: "Jel Teknolojisi",
        desc: "Nefes alabilen gözenekli yapı ve serinletici moleküler jel tabakası. Terlemeyi önler.",
        features: ["Serinletici Jel", "Gözenekli Yapı", "Ferah Uyku"],
        size: "60 x 40 x 13 cm",
        icon: Thermometer,
    },
    {
        code: "ORP-50",
        name: "C-PAP",
        type: "Medikal Yastık",
        cat: "Klinik & Özel Destek",
        desc: "CPAP/BiPAP maske kullanıcıları için özel oyuntulu tasarım. Hava kaçaklarını ve maske baskısını önler.",
        features: ["Maske Uyumlu", "Horlama Önleyici", "Uyku Apnesi"],
        size: "57 x 30 x 13/10 cm",
        icon: Wind,
    },
    {
        code: "ORP-19",
        name: "SEVERA",
        type: "Oturma Minderi",
        cat: "Rehabilitasyon",
        desc: "Kuyruk sokumu ve kalça kemikleri üzerindeki baskıyı azaltır. Dik duruşu destekler, anatomik yapıdadır.",
        features: ["Kuyruk Sokumu", "Dik Duruş", "Gizli Oyuntu"],
        size: "43 x 9 cm",
        icon: ShieldCheck,
    },
    {
        code: "ORP-32",
        name: "ITER TRAVEL",
        type: "Visco Yastık",
        cat: "Seyahat Konforu",
        desc: "Uzun yolculuklarda boynunuzu destekleyerek ergonomik bir dinlenme sağlar. Taşıması kolaydır.",
        features: ["U-Form", "Ergonomik", "Kompakt"],
        size: "31 x 24 x 10 cm",
        icon: Heart,
    },
    {
        code: "ORP-44",
        name: "PREGNANT",
        type: "U-Form Yastık",
        cat: "Anne & Bebek",
        desc: "Hamilelik döneminde sırt ve bel ağrılarını hafifletir, gece boyunca vücudun doğal hatlarına uyum sağlar.",
        features: ["Tam Vücut Desteği", "Sırt ve Bel", "Yıkanabilir Kılıf"],
        size: "65 x 110 cm",
        icon: Heart,
    },
];

export default function ProductsSection() {
    const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

    return (
        <section id="urunler" className="py-28 bg-white border-t border-stone-100">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
                >
                    <div className="max-w-xl">
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 mb-4">
                            Öne Çıkan Ürünler
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl text-brand-navy leading-tight">
                            Bestseller
                            <br />
                            <em className="not-italic text-stone-400">Medikal & Ortopedik.</em>
                        </h2>
                    </div>
                    <a href="#iletisim" className="flex-shrink-0 flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-brand-navy group transition-colors">
                        Tüm Kataloğu İndir
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product, i) => {
                        return (
                            <motion.div
                                key={product.code}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-5%" }}
                                transition={{ duration: 0.5, delay: i * 0.07 }}
                                className="group bg-[#FAF8F5] border border-stone-200 rounded-3xl overflow-hidden hover:shadow-xl hover:shadow-stone-200/50 hover:border-amber-200 transition-all duration-300 flex flex-col"
                            >
                                {/* Image Placeholder / Top Area */}
                                <div className="h-64 bg-white flex items-center justify-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-stone-50 group-hover:bg-amber-50/30 transition-colors duration-500" />

                                    {/* Photo from catalog */}
                                    <div className="relative z-10 w-full h-full group-hover:scale-105 transition-transform duration-700">
                                        <Image
                                            src={`/products/${product.code}.webp`}
                                            alt={product.name}
                                            fill
                                            className="object-contain p-8"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        />
                                    </div>

                                    {/* Category Badge */}
                                    <div className="absolute top-4 right-4 z-20">
                                        <span className="bg-amber-100 text-amber-700 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm">
                                            {product.cat}
                                        </span>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-7 flex flex-col flex-grow bg-white border-t border-stone-100">
                                    <div className="mb-4 flex items-center justify-between">
                                        <div>
                                            <h3 className="font-display text-2xl text-brand-navy mb-1">{product.name}</h3>
                                            <p className="text-sm font-semibold text-stone-400">{product.type}</p>
                                        </div>
                                        <span className="bg-stone-100 text-stone-600 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md">
                                            {product.code}
                                        </span>
                                    </div>

                                    <p className="text-stone-600 text-sm leading-relaxed mb-6 flex-grow">
                                        {product.desc}
                                    </p>

                                    {/* Features & Size */}
                                    <div className="space-y-4 mb-8">
                                        <div className="flex flex-wrap gap-2">
                                            {product.features.map(f => (
                                                <span key={f} className="bg-stone-50 border border-stone-100 text-stone-500 text-xs px-2 py-1 rounded-md">
                                                    {f}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="text-xs font-medium text-stone-400 flex items-center gap-2">
                                            <span className="w-1.5 h-1.5 rounded-full bg-stone-300 block" />
                                            Boyut: {product.size}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="pt-4 border-t border-stone-100">
                                        <button
                                            onClick={() => setSelectedProduct(product)}
                                            className="w-full bg-brand-navy hover:bg-brand-navy-light text-white text-sm font-semibold py-3 rounded-xl transition-colors text-center"
                                        >
                                            Detayları Gör
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Catalog Download CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex justify-center mt-12"
                >
                    <a
                        href="/OrpedoxCatalog.pdf"
                        download
                        className="inline-flex items-center gap-2.5 px-8 py-4 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-full shadow-lg shadow-brand-navy/20 transition-all hover:scale-105"
                    >
                        <Download className="h-4 w-4" />
                        Kataloğu İndir
                    </a>
                </motion.div>
            </div>

            <AnimatePresence>
                {selectedProduct && (
                    <ProductModal
                        product={selectedProduct}
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
