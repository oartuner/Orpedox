"use client";
import { motion } from "framer-motion";
import { Layers, ShieldCheck, Thermometer, Zap } from "lucide-react";

const features = [
    {
        icon: Layers,
        title: "%100 Gerçek Viskoelastik",
        desc: "Vücut sıcaklığına ve basınca duyarlı hücre yapısı — alışılmış süngerden farklı olarak her pozisyona adapte olur.",
        accent: "text-amber-600",
        bg: "bg-amber-50",
    },
    {
        icon: ShieldCheck,
        title: "Antialerjik & Anti-bakteriyel",
        desc: "Otel, klinik ve kurumsal kullanıma uygun hijyenik kumaş. Anti-mite, anti-bakteriyel sertifikalı.",
        accent: "text-teal-600",
        bg: "bg-teal-50",
    },
    {
        icon: Thermometer,
        title: "Isı Regulasyonu",
        desc: "Gözenekli visco hücreleri ısıyı ve nemi dengeler. Jel modellerde ekstra serinletici katman.",
        accent: "text-stone-600",
        bg: "bg-stone-100",
    },
    {
        icon: Zap,
        title: "Klinik Basınç Dağılımı",
        desc: "Vücut ağırlığını milimetrik eşdağıtım ile boyun ve belde biriken baskıyı sıfıra indirir.",
        accent: "text-rose-500",
        bg: "bg-rose-50",
    },
];

const usedBy = [
    { label: "Hastaneler", n: "120+" },
    { label: "5★ Otel", n: "85+" },
    { label: "Fizyoterapi", n: "200+" },
    { label: "B2B Firma", n: "500+" },
];

export default function ScienceSection() {
    return (
        <section id="bilim" className="py-28 bg-white">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top headline */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-600 mb-4">
                            Orpedox Teknolojisi
                        </p>
                        <h2 className="font-display text-4xl md:text-5xl text-brand-navy leading-tight">
                            Daha İyi Bir Uyku
                            <br />
                            <em className="not-italic text-stone-400">Tesadüf Değil,</em>
                            <br />
                            Mühendislik.
                        </h2>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="lg:pt-4"
                    >
                        <p className="text-stone-500 text-lg leading-relaxed mb-8">
                            Sıradan sünger reaktif davranır — şeklinize adapte olmaz.
                            Orpedox viskoelastik hücreleri vücut sıcaklığı ve basınçla
                            aktif olarak şekillenerek tam anatomik destek sağlar.
                        </p>

                        {/* Counter row */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {usedBy.map((u) => (
                                <div key={u.label} className="text-center py-5 rounded-2xl bg-stone-50 border border-stone-100">
                                    <div className="text-2xl font-black text-brand-navy mb-1">{u.n}</div>
                                    <div className="text-xs text-stone-400 font-medium uppercase tracking-wider">{u.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Feature cards — horizontal strips */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {features.map((f, i) => {
                        const Icon = f.icon;
                        return (
                            <motion.div
                                key={f.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="flex gap-5 p-7 rounded-2xl border border-stone-100 hover:border-stone-200 hover:shadow-md hover:shadow-stone-100 transition-all group"
                            >
                                <div className={`flex-shrink-0 p-3 rounded-xl ${f.bg} h-fit group-hover:scale-105 transition-transform`}>
                                    <Icon className={`h-5 w-5 ${f.accent}`} />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-brand-navy mb-2">{f.title}</h3>
                                    <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Bottom quote — trust signal */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-14 bg-amber-50 border border-amber-100 rounded-3xl p-10 flex flex-col md:flex-row gap-8 items-start"
                >
                    <div className="flex-shrink-0 text-6xl text-amber-300 font-serif leading-none">&quot;</div>
                    <div>
                        <p className="text-stone-700 text-lg leading-relaxed italic mb-4">
                            Orpedox ürünleri kliniğimizde boyun fıtığı rehabilitasyon protokolünün
                            ayrılmaz bir parçası hâline geldi. Hasta uyum oranlarımız belirgin şekilde arttı.
                        </p>
                        <p className="text-stone-500 text-sm font-semibold">
                            — Uzm. Dr. A. Yıldız, Ortopedi ve Travmatoloji Uzmanı
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
