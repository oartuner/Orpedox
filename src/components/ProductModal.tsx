"use client";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import Image from "next/image";

interface ProductData {
    code: string;
    name: string;
    type: string;
    cat: string;
    desc: string;
    features: string[];
    size: string;
    [key: string]: unknown;
}

export default function ProductModal({ product, onClose }: { product: ProductData, onClose: () => void }) {
    // Prevent body scroll when modal is open
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-brand-navy/60 backdrop-blur-sm cursor-pointer"
                onClick={onClose}
            />

            {/* Modal Container */}
            <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-50 p-2 bg-white/80 backdrop-blur-md hover:bg-stone-100 text-stone-600 rounded-full transition-colors shadow-sm"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Left: Image */}
                <div className="w-full md:w-1/2 bg-[#FAF8F5] relative p-8 md:p-12 flex items-center justify-center border-b md:border-b-0 md:border-r border-stone-100 min-h-[300px]">
                    {/* Watermark */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] md:text-[140px] font-black text-brand-navy/[0.03] select-none whitespace-nowrap -rotate-12 pointer-events-none">
                        {product.code}
                    </div>

                    <motion.div
                        layoutId={`product-img-${product.code}`}
                        className="relative w-full max-w-sm aspect-square z-10 drop-shadow-2xl mix-blend-darken"
                    >
                        <Image
                            src={`/products/${product.code}.webp`}
                            alt={product.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                    </motion.div>
                </div>

                {/* Right: Content */}
                <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="bg-amber-100 text-amber-700 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                            {product.cat}
                        </span>
                        <span className="text-stone-400 font-semibold text-sm">
                            {product.code}
                        </span>
                    </div>

                    <h2 className="font-display text-3xl md:text-4xl text-brand-navy mb-1">
                        {product.name}
                    </h2>
                    <h3 className="text-base text-stone-500 font-medium mb-4">
                        {product.type}
                    </h3>

                    <div className="w-10 h-0.5 bg-amber-400 rounded-full mb-4" />

                    <p className="text-stone-600 text-sm leading-relaxed mb-5">
                        {product.desc}
                    </p>

                    {/* Technical Details */}
                    <div className="bg-stone-50 rounded-xl p-4 border border-stone-100 mb-5">
                        <h4 className="font-semibold text-brand-navy mb-3 text-sm">Ürün Özellikleri</h4>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {product.features.map((f: string) => (
                                <span key={f} className="bg-white border border-stone-200 text-stone-600 text-xs font-medium px-2.5 py-1 rounded-lg shadow-sm">
                                    {f}
                                </span>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-stone-500 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 block" />
                            Boyutlar: <span className="text-stone-800">{product.size}</span>
                        </div>
                    </div>

                    {/* CTA */}
                    <a
                        href="#iletisim"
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
