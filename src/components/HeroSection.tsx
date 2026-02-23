"use client";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Star, Award } from "lucide-react";
import Image from "next/image";

const badges = [
    { icon: ShieldCheck, text: "CE Sertifikalı" },
    { icon: Award, text: "ISO 9001" },
    { icon: Star, text: "15+ Yıllık Deneyim" },
];

export default function HeroSection() {
    return (
        <section className="relative min-h-[85vh] sm:min-h-screen flex items-center overflow-hidden bg-[#FAF8F5]">
            {/* Clean background shapes instead of blurry fog */}
            <div className="absolute top-20 right-[-80px] w-[500px] h-[500px] rounded-full bg-amber-50 pointer-events-none" />

            {/* Decorative pill */}
            <div className="absolute top-36 right-16 w-40 h-64 bg-amber-50 border border-amber-200/60 rounded-[100px] rotate-12 hidden lg:block float-anim opacity-60" />
            <div className="absolute bottom-28 right-40 w-24 h-24 bg-stone-100 border border-stone-200/60 rounded-full hidden lg:block" style={{ animationDelay: '2s' }} />

            <div className="max-w-7xl mx-auto px-6 pt-24 sm:pt-28 pb-16 sm:pb-20 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left content */}
                    <div>
                        {/* Label */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-semibold uppercase tracking-[0.12em] mb-8"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            Uykunun Zirvesi
                        </motion.div>

                        {/* Headline — serif display */}
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, delay: 0.1 }}
                            className="font-display text-5xl sm:text-6xl md:text-7xl text-brand-navy leading-[1.05] mb-6"
                        >
                            Uykunun
                            <br />
                            <em className="text-amber-600 not-italic">Sanatı</em>{" "}
                            &amp;
                            <br />
                            Bilimi.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.25 }}
                            className="text-stone-500 text-lg leading-relaxed mb-10 max-w-md"
                        >
                            Medikal bilim ile eşsiz konforun buluştuğu nokta. Vücudunuzun
                            doğal yapısına saygı gösteren, %100 gerçek visco ile tasarlanmış
                            ortopedik çözümler.
                        </motion.p>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.38 }}
                            className="flex flex-col sm:flex-row gap-4 mb-14"
                        >
                            <a href="#koleksiyonlar"
                                className="group flex items-center justify-center gap-2 px-7 py-4 bg-brand-navy hover:bg-brand-navy-light text-white font-semibold rounded-full shadow-lg shadow-brand-navy/10 transition-all">
                                Koleksiyonu Keşfet
                                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                            <a href="#bilim"
                                className="flex items-center justify-center px-7 py-4 border border-stone-300 hover:border-stone-400 text-stone-700 font-semibold rounded-full hover:bg-stone-50 transition-all">
                                Teknolojiyi Gör
                            </a>
                        </motion.div>

                        {/* Trust badges */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.55 }}
                            className="flex flex-wrap gap-4"
                        >
                            {badges.map(({ icon: Icon, text }) => (
                                <div key={text} className="flex items-center gap-2 text-stone-500 text-sm">
                                    <Icon className="h-4 w-4 text-amber-600" />
                                    {text}
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right — visual composition */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:flex items-center justify-center"
                    >
                        {/* Large product card without blur */}
                        <div className="relative w-full max-w-md">
                            <div className="aspect-[4/5] rounded-[3rem] bg-white border border-stone-200 shadow-2xl overflow-hidden flex flex-col justify-end p-8 relative items-center">

                                {/* Clear Product Image */}
                                <div className="absolute inset-0 top-10 flex items-center justify-center pointer-events-none z-0">
                                    <Image
                                        src="/products/ORP-01.webp"
                                        alt="Orpedox Aurline Visco Yastık"
                                        fill
                                        className="object-contain p-10 drop-shadow-2xl mix-blend-darken scale-110"
                                    />
                                </div>

                                {/* Floating label */}
                                <div className="bg-white/90 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-stone-100 z-10 w-full max-w-xs mt-auto">
                                    <p className="text-xs font-semibold text-amber-600 uppercase tracking-wider mb-1">500+ Kurumsal Müşteri</p>
                                    <p className="text-brand-navy font-bold text-lg leading-tight">Türkiye&apos;nin Güvendiği<br />Visco Marka</p>
                                </div>
                            </div>

                            {/* Floating stat pill */}
                            <div className="absolute -top-6 -right-6 bg-amber-600 text-white rounded-2xl px-5 py-4 shadow-xl shadow-amber-600/25">
                                <div className="text-2xl font-black">%100</div>
                                <div className="text-amber-100 text-xs font-medium">Gerçek Visco</div>
                            </div>

                            {/* Small floating card */}
                            <div className="absolute -bottom-4 -left-8 bg-white rounded-2xl px-5 py-4 shadow-xl border border-stone-100">
                                <div className="text-2xl font-black text-brand-navy">50+</div>
                                <div className="text-stone-400 text-xs font-medium">Ürün</div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Bottom scrolling brand strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-20 pt-8 border-t border-stone-200/60 flex flex-wrap gap-x-12 gap-y-3 items-center"
                >
                    <span className="text-xs uppercase tracking-widest text-stone-400 font-medium">Güvenen Kurumlar</span>
                    {["Hastaneler", "5★ Oteller", "Fizyoterapi Klinikleri", "Huzurevleri", "Kurumsal Tedarikçiler"].map((item) => (
                        <span key={item} className="text-stone-400 text-sm font-medium">{item}</span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
