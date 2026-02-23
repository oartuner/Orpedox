"use client";
import { motion } from "framer-motion";
import { Building2, FlaskConical, ShieldCheck, Award } from "lucide-react";

const stats = [
    {
        icon: Building2,
        number: "500+",
        title: "Kurumsal Müşteri",
        desc: "Hastane, otel, klinik ve huzurevlerinin güvendiği tercih.",
    },
    {
        icon: FlaskConical,
        number: "%100",
        title: "Gerçek Visco",
        desc: "Dolgu malzeme veya katkı maddesi yok. Saf visco, saf konfor.",
    },
    {
        icon: ShieldCheck,
        number: "15+",
        title: "Yıllık Uzmanlık",
        desc: "Türkiye'de medikal visco üretiminde 15 yılı aşan deneyim.",
    },
    {
        icon: Award,
        number: "4",
        title: "Uluslararası Sertifika",
        desc: "CE, ISO 9001, TSE ve OEKO-TEX ile belgelenmiş kalite.",
    },
];

export default function WhyUsSection() {
    return (
        <section className="py-28 bg-brand-navy relative overflow-hidden">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                    backgroundSize: "40px 40px",
                }}
            />
            {/* Amber glow accent */}
            <div className="absolute top-[-80px] right-[-80px] w-[400px] h-[400px] rounded-full bg-amber-500/10 pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-400 mb-4">
                        Fark Yaratan Detaylar
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl text-white leading-tight mb-5">
                        Neden Orpedox?
                    </h2>
                    <p className="text-stone-400 text-lg max-w-xl mx-auto leading-relaxed">
                        Her yastık visco değildir. Her visco da Orpedox değildir.
                        Farkı rakamlar anlatıyor.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                    {stats.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <motion.div
                                key={s.title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="bg-white/[0.05] border border-white/10 rounded-2xl p-7 hover:bg-white/[0.08] hover:border-amber-400/30 transition-all duration-300 group"
                            >
                                <div className="w-11 h-11 rounded-xl bg-amber-500/10 flex items-center justify-center mb-5 group-hover:bg-amber-500/20 transition-colors">
                                    <Icon className="w-5 h-5 text-amber-400" />
                                </div>
                                <div className="font-display text-4xl font-black text-white mb-1">
                                    {s.number}
                                </div>
                                <div className="font-semibold text-white text-base mb-2">
                                    {s.title}
                                </div>
                                <p className="text-stone-400 text-sm leading-relaxed">
                                    {s.desc}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom CTA strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-10 border-t border-white/10"
                >
                    <p className="text-stone-300 text-lg font-medium text-center sm:text-left">
                        Orpedox ile çalışan kurumlar güvendi —{" "}
                        <span className="text-white font-semibold">siz de güvenin.</span>
                    </p>
                    <a
                        href="#iletisim"
                        className="flex-shrink-0 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-white font-bold rounded-full shadow-lg shadow-amber-500/25 transition-all hover:scale-105"
                    >
                        Teklif Al
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
