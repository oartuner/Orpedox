"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        id: "01",
        title: "Boyun & Omurga Desteği",
        subtitle: "Ortopedik & Medikal Seri",
        desc: "Boyun fıtığı, postür bozukluğu, sabah tutukluğu için. AURLINE, VARIUS, APERI, HELLA — klinik onaylı visco formülü.",
        tag: "En Çok Talep Edilen",
        color: "from-stone-100 to-amber-50",
        tagColor: "bg-amber-100 text-amber-700",
        size: "large",
    },
    {
        id: "02",
        title: "Seyahat & Mobil Konfor",
        subtitle: "Jel Teknolojisi Serisi",
        desc: "Serinletici moleküler jel tabakası. Uzun yolculuklar için tasarlanmış, antialerjik.",
        tag: "Yeni",
        color: "from-teal-50 to-stone-100",
        tagColor: "bg-teal-100 text-teal-700",
        size: "small",
    },
    {
        id: "03",
        title: "Rehabilitasyon & Destek",
        subtitle: "Özel Destek Minderleri",
        desc: "Koksiks, BBL, hemoroid, reflü için. Klinik ortamlara özel dayanıklılık + konfor dengesi.",
        tag: "Klinik Onaylı",
        color: "from-rose-50 to-stone-50",
        tagColor: "bg-rose-100 text-rose-700",
        size: "small",
    },
    {
        id: "04",
        title: "Anne & Yenidoğan",
        subtitle: "Güvenli Bakım Serisi",
        desc: "Emzirme yastıkları, reflü önleyici konumlandırma, hipoalerjenik bebek ürünleri.",
        tag: "Güvenli Materyal",
        color: "from-amber-50 to-rose-50",
        tagColor: "bg-amber-100 text-amber-700",
        size: "small",
    },
];

export default function CategoryShowcase() {
    return (
        <section id="koleksiyonlar" className="py-28 bg-[#F5F2EE] hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
                >
                    <div className="max-w-lg">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-600 mb-3">
                            Premium Koleksiyonlar
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl text-brand-navy leading-tight">
                            Her İhtiyaca Özel
                            <br />
                            <em className="not-italic text-stone-500">Çözüm Ailesi.</em>
                        </h2>
                    </div>
                    <a href="#iletisim" className="flex-shrink-0 flex items-center gap-2 text-sm font-semibold text-stone-600 hover:text-brand-navy group transition-colors">
                        Tüm Kataloğu Gör
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </motion.div>

                {/* Grid — 1 big left + 3 stacked right */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

                    {/* Large card */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className={`lg:col-span-5 rounded-3xl bg-gradient-to-br ${categories[0].color} p-10 flex flex-col justify-between min-h-[480px] relative overflow-hidden group cursor-pointer hover:shadow-xl hover:shadow-stone-200/60 transition-all duration-500`}
                    >
                        <div>
                            <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${categories[0].tagColor} mb-6`}>
                                {categories[0].tag}
                            </span>
                            <h3 className="font-display text-3xl text-brand-navy mb-2">{categories[0].title}</h3>
                            <p className="text-sm text-stone-500 font-medium mb-4">{categories[0].subtitle}</p>
                            <p className="text-stone-600 leading-relaxed">{categories[0].desc}</p>
                        </div>
                        <div className="flex items-center gap-2 text-stone-700 text-sm font-semibold group-hover:gap-3 transition-all mt-8">
                            Seriyi İncele <ArrowRight className="h-4 w-4" />
                        </div>
                        <div className="absolute bottom-8 right-8 text-8xl font-black text-brand-navy/5 select-none">
                            {categories[0].id}
                        </div>
                    </motion.div>

                    {/* 3 smaller cards */}
                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {categories.slice(1).map((cat, i) => (
                            <motion.div
                                key={cat.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className={`rounded-3xl bg-gradient-to-br ${cat.color} p-7 group cursor-pointer hover:shadow-lg hover:shadow-stone-200/60 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden`}
                            >
                                <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full ${cat.tagColor} mb-5`}>
                                    {cat.tag}
                                </span>
                                <h3 className="font-display text-xl text-brand-navy mb-1">{cat.title}</h3>
                                <p className="text-xs text-stone-500 font-medium mb-3">{cat.subtitle}</p>
                                <p className="text-sm text-stone-600 leading-relaxed line-clamp-3">{cat.desc}</p>
                                <div className="flex items-center gap-1.5 text-stone-600 text-xs font-semibold mt-5 group-hover:gap-2.5 transition-all">
                                    İncele <ArrowRight className="h-3.5 w-3.5" />
                                </div>
                                <div className="absolute bottom-4 right-4 text-5xl font-black text-brand-navy/5 select-none">
                                    {cat.id}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
