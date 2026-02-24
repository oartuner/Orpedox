"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Mail, Phone, MapPin, CheckCircle, Loader2 } from "lucide-react";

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
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => setIsSuccess(false), 5000); // Reset after 5s
        }, 1500);
    };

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
                        fiyat teklifi alın. Uzman ekibimiz 24 saat içinde size dönüş yapsın.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

                    {/* Left: Perks + Contacts */}
                    <motion.div
                        initial={{ opacity: 0, x: -16 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-10%" }}
                        transition={{ duration: 0.6 }}
                        className="lg:col-span-5 space-y-6 flex flex-col justify-between"
                    >
                        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-stone-200 shadow-sm flex-grow">
                            <h3 className="font-display text-2xl text-brand-navy mb-6">
                                Kurumsal Çözüm Ortaklığı
                            </h3>
                            <ul className="space-y-4">
                                {perks.map((p) => (
                                    <li key={p} className="flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <span className="text-amber-600 text-xs font-bold">✓</span>
                                        </div>
                                        <span className="text-stone-700 font-medium text-sm leading-relaxed">{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                            {contacts.map(({ icon: Icon, label, value, href }) => (
                                <a key={label} href={href}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-stone-200 hover:border-amber-300 hover:shadow-md transition-all group"
                                >
                                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 group-hover:bg-amber-100 group-hover:scale-110 transition-all">
                                        <Icon className="h-5 w-5 text-amber-600" />
                                    </div>
                                    <div>
                                        <div className="text-xs text-stone-400 font-semibold uppercase tracking-wider mb-0.5">{label}</div>
                                        <div className="text-sm text-brand-navy font-bold">{value}</div>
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
                        className="lg:col-span-7 relative h-full"
                    >
                        <div className="bg-white rounded-3xl p-8 lg:p-10 border border-stone-200 shadow-sm h-full overflow-hidden">
                            <AnimatePresence mode="wait">
                                {isSuccess ? (
                                    <motion.div
                                        key="success"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="h-full flex flex-col items-center justify-center text-center py-20"
                                    >
                                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                                            <CheckCircle className="w-10 h-10" />
                                        </div>
                                        <h3 className="font-display text-3xl text-brand-navy mb-3">Talebiniz Alındı</h3>
                                        <p className="text-stone-500 max-w-sm leading-relaxed">
                                            Kurumsal teklif talebiniz ekibimize ulaştı. Satış temsilcimiz belirttiğiniz iletişim bilgileri üzerinden en kısa sürede sizinle iletişime geçecektir.
                                        </p>
                                    </motion.div>
                                ) : (
                                    <motion.form
                                        key="form"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        onSubmit={handleSubmit}
                                        className="flex flex-col h-full space-y-5"
                                    >
                                        <div className="mb-2">
                                            <h3 className="font-display text-2xl text-brand-navy">Tedarik & İletişim Formu</h3>
                                            <p className="text-sm text-stone-400 mt-1">Lütfen şirket bilgilerinizi eksiksiz doldurun.</p>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Firma / Kurum Adı *</label>
                                                <input required type="text" placeholder="Orpedox A.Ş." className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5]" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Yetkili Kişi *</label>
                                                <input required type="text" placeholder="Ad Soyad" className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5]" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Kurumsal E-posta *</label>
                                                <input required type="email" placeholder="kurumsal@firma.com" className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5]" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Telefon *</label>
                                                <input required type="tel" placeholder="+90 5XX XXX XX XX" className="w-full border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5]" />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Kurum Tipi</label>
                                                <select className="w-full border border-stone-200 text-brand-navy rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5] appearance-none cursor-pointer">
                                                    <option value="" disabled selected>Seçiniz...</option>
                                                    <option value="Hastane">Hastane / Tıp Merkezi</option>
                                                    <option value="Fizyoterapi">Fizik Tedavi & Rehabilitasyon</option>
                                                    <option value="Otel">Otel / Konaklama Tesisleri</option>
                                                    <option value="Eczane">Eczane / Medikal Market</option>
                                                    <option value="Distribütör">Toptancı / Distribütör</option>
                                                    <option value="Diger">Diğer</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">İlgilenilen Seri</label>
                                                <select className="w-full border border-stone-200 text-brand-navy rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all bg-[#FAF8F5] appearance-none cursor-pointer">
                                                    <option value="Tümü">Tüm Katalog / Genel</option>
                                                    <option value="Omurga">Boyun & Omurga Serisi</option>
                                                    <option value="Destek">Oturma & Destek Minderleri</option>
                                                    <option value="Jel">Serinletici Jel Serisi</option>
                                                    <option value="Bebek">Anne & Bebek Grubu</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="flex-grow">
                                            <label className="block text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">Mesajınız & Tahmini Adet</label>
                                            <textarea
                                                required
                                                rows={3}
                                                placeholder="Lütfen ihtiyacınızı detaylandırın (Örn: 50 adet boyun fıtığı yastığı, logolu ambalaj ile.)"
                                                className="w-full h-full min-h-[100px] border border-stone-200 text-brand-navy placeholder:text-stone-300 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy transition-all resize-none bg-[#FAF8F5]"
                                            />
                                        </div>

                                        <div className="pt-2">
                                            <button
                                                disabled={isSubmitting}
                                                type="submit"
                                                className="w-full flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-navy-light disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold text-sm uppercase tracking-wider py-4 rounded-xl shadow-lg shadow-brand-navy/20 transition-all"
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="w-5 h-5 animate-spin" /> Gönderiliyor...
                                                    </>
                                                ) : (
                                                    <>
                                                        Teklif İste <ArrowRight className="w-4 h-4" />
                                                    </>
                                                )}
                                            </button>
                                            <p className="text-[10px] text-stone-400 text-center mt-3 font-medium">
                                                Formu göndererek <a href="#" className="underline hover:text-stone-600">Gizlilik Politikamızı</a> kabul etmiş sayılırsınız.
                                            </p>
                                        </div>
                                    </motion.form>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
