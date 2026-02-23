"use client";
import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

const perks = [
    "Minimum sipariş şartsız toplu teklif",
    "Özel logo ve ambalaj çözümleri",
    "Türkiye geneli lojistik ve stok desteği",
    "İhracat ve uluslararası sevkiyat",
    "Klinik koşullara göre özel formülasyon",
];

const contacts = [
    { icon: Mail, label: "E-posta", value: "info@orpedox.com", href: "mailto:info@orpedox.com" },
    { icon: Phone, label: "Telefon", value: "+90 224 267 00 07", href: "tel:+902242670007" },
    { icon: MapPin, label: "Adres", value: "Osmangazi / Bursa, Türkiye", href: "#" },
];

export default function B2BSection() {
    return (
        <section id="iletisim" className="py-28 bg-[#F5F2EE]">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-600 mb-4">
                        Kurumsal
                    </p>
                    <h2 className="font-display text-4xl md:text-5xl text-brand-navy mb-5">
                        Toplu Tedarik &amp; Özel Fiyatlandırma.
                    </h2>
                    <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
                        Hastane, otel, huzurevi veya bayi ağınız için kişiselleştirilmiş
                        fiyat teklifi alın. 24 saat içinde geri dönüş garantisi.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                    {/* Left: Perks + Contacts */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 space-y-6"
                    >
                        <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm">
                            <h3 className="font-semibold text-brand-navy text-lg mb-6">
                                Toplu Tedarik Avantajları
                            </h3>
                            <ul className="space-y-4">
                                {perks.map((p) => (
                                    <li key={p} className="flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <span className="text-amber-600 text-xs font-bold">✓</span>
                                        </div>
                                        <span className="text-stone-700 text-sm">{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-3">
                            {contacts.map(({ icon: Icon, label, value, href }) => (
                                <a key={label} href={href}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-200 hover:border-amber-300 hover:shadow-md transition-all group"
                                >
                                    <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100 group-hover:bg-amber-100 transition-colors">
                                        <Icon className="h-4 w-4 text-amber-600" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-stone-400 font-medium">{label}</div>
                                        <div className="text-sm text-stone-800 font-semibold">{value}</div>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-7 bg-white rounded-3xl p-10 border border-stone-200 shadow-sm"
                    >
                        <h3 className="font-semibold text-brand-navy text-xl mb-8">
                            Fiyat Teklifi Formu
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                            {[
                                { label: "Firma / Kurum Adı", placeholder: "Orpedox A.Ş." },
                                { label: "Yetkili Kişi", placeholder: "Ad Soyad" },
                                { label: "E-posta", placeholder: "kurumsal@firma.com" },
                                { label: "Telefon", placeholder: "+90 5XX XXX XX XX" },
                            ].map((f) => (
                                <div key={f.label}>
                                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                                        {f.label}
                                    </label>
                                    <input
                                        type="text"
                                        placeholder={f.placeholder}
                                        className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all bg-stone-50/50"
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="mb-6">
                            <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                                Ürün ve Miktar Talebi
                            </label>
                            <textarea
                                rows={4}
                                placeholder="Hangi ürünleri, yaklaşık kaç adet ihtiyaç duyuyorsunuz? Özel gereksinimler..."
                                className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 transition-all resize-none bg-stone-50/50"
                            />
                        </div>

                        <button className="w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-base py-4 rounded-xl shadow-lg shadow-amber-600/20 transition-all group active:scale-[0.98]">
                            Teklif Talebini Gönder
                            <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <p className="text-xs text-stone-400 text-center mt-4">
                            Bilgileriniz üçüncü şahıslarla paylaşılmaz.
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
