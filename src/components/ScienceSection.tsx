"use client";
import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Dna, Microscope, Fingerprint, Activity, Beaker, CheckCircle2 } from "lucide-react";

const techSpecs = [
    { icon: Dna, title: "Mikro-Hücresel Bellek", desc: "Sıradan süngerlerin aksine, ısıya ve ağırlığa reaksiyon göstererek şekil alan akıllı hafıza." },
    { icon: Activity, title: "Dinamik Destek Formülü", desc: "Boyun çukurunu milimetrik doldurarak sabah tutulmaları ve sinir baskılarını minimize eder." },
    { icon: Microscope, title: "Anti-Mite ve Hipoalerjenik", desc: "Klinik laboratuvarlarda test edilmiş; toz akarı, mantar ve bakteri barındırmayan %100 hijyenik yapı." },
    { icon: Fingerprint, title: "Kişiye Özel Adaptasyon", desc: "İlk dokunuştan itibaren vücut izinizi kopyalar ve yatakta döndüğünüzde milisaniyeler içinde yeniden adapte olur." }
];

export default function ScienceSection() {
    const videoRef = useRef<HTMLVideoElement>(null);

    const handleMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.play();
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            // Optional: videoRef.current.currentTime = 0; if you want it to reset
        }
    };

    return (
        <section id="bilim" className="py-28 bg-[#FAFAF9] overflow-hidden relative">
            {/* Technical Background Blueprint Grid */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
                    backgroundSize: `40px 40px`
                }}
            />

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-24 max-w-3xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 mb-6">
                        <Beaker className="w-4 h-4 text-brand-navy" />
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-navy">Ar-Ge & İnovasyon</span>
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl text-brand-navy leading-tight mb-6">
                        Mühendislik Harikası,<br />
                        <span className="text-amber-600 italic font-serif">Klinik Kanıtlı</span> Uyku.
                    </h2>
                    <p className="text-stone-500 text-lg leading-relaxed">
                        Orpedox teknolojisinin kalbinde, her bir mikroskobik gözenek tasarımının
                        baskıyı sıfırlamak üzere optimize edildiği açık hücreli viskoelastik formül yatar.
                    </p>
                </motion.div>

                {/* Main Showcase Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">

                    {/* Left: Product Layer Video */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-6 flex items-center justify-center relative cursor-pointer group"
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                    >
                        <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-64 h-64 bg-amber-400/20 blur-[100px] rounded-full pointer-events-none" />

                        <video
                            ref={videoRef}
                            src="/science-layers.webm"
                            className="w-full max-w-lg h-auto object-cover drop-shadow-2xl relative z-10 rounded-3xl overflow-hidden border border-white/border transition-all group-hover:shadow-amber-500/10 group-hover:scale-[1.02]"
                            muted
                            playsInline
                            loop
                            poster="/science-layers-poster.webp" // We can add a poster later if needed
                        />

                        {/* Play Indicator Hint */}
                        <div className="absolute inset-x-0 bottom-4 text-center z-20 pointer-events-none opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                            <span className="bg-brand-navy/80 backdrop-blur text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow-lg">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                                Oynatmak İçin Üzerine Gelin
                            </span>
                        </div>
                    </motion.div>

                    {/* Right: Technical Specs Grid */}
                    <div className="lg:col-span-6">

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {techSpecs.map((spec, i) => {
                                const Icon = spec.icon;
                                return (
                                    <motion.div
                                        key={spec.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        className="bg-white p-7 rounded-3xl border border-stone-100 shadow-sm hover:shadow-md hover:border-brand-navy/10 transition-all group"
                                    >
                                        <div className="w-12 h-12 rounded-2xl bg-brand-navy/5 border border-brand-navy/10 flex items-center justify-center text-brand-navy mb-5 group-hover:scale-110 group-hover:bg-brand-navy group-hover:text-white transition-all">
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        <h4 className="font-bold text-brand-navy text-base mb-3 leading-tight">{spec.title}</h4>
                                        <p className="text-stone-500 text-sm leading-relaxed">{spec.desc}</p>
                                    </motion.div>
                                );
                            })}
                        </div>

                    </div>
                </div>

                {/* Trust Footer */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 pt-10 border-t border-stone-200 flex flex-wrap items-center justify-center gap-8 md:gap-16 grayscale opacity-60 pointer-events-none"
                >
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> <span className="text-sm font-bold uppercase tracking-wider">ISO 9001</span></div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> <span className="text-sm font-bold uppercase tracking-wider">Oeko-Tex Standard 100</span></div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> <span className="text-sm font-bold uppercase tracking-wider">Klinik Onaylı</span></div>
                    <div className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> <span className="text-sm font-bold uppercase tracking-wider">%100 Yerli Üretim</span></div>
                </motion.div>

            </div>
        </section>
    );
}
