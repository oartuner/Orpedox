import Link from "next/link";
import Image from "next/image";

const links: Record<string, { label: string; href: string }[]> = {
    Koleksiyonlar: [
        { label: "Ortopedik Yastıklar", href: "#koleksiyonlar" },
        { label: "Jel Serisi", href: "#koleksiyonlar" },
        { label: "Destek Minderleri", href: "#koleksiyonlar" },
        { label: "Anne & Bebek", href: "#koleksiyonlar" },
        { label: "Tüm Katalog", href: "#iletisim" },
    ],
    Kurumsal: [
        { label: "Hakkımızda", href: "#bilim" },
        { label: "Kalite & Sertifikalar", href: "#bilim" },
        { label: "B2B Tedarik", href: "#iletisim" },
        { label: "Bayi Başvurusu", href: "#iletisim" },
    ],
    Yardım: [
        { label: "Doğru Yastık Seçimi", href: "#bilim" },
        { label: "SSS", href: "#bilim" },
        { label: "Kargo & Teslimat", href: "#iletisim" },
        { label: "İade Koşulları", href: "#iletisim" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-brand-navy border-t border-brand-navy-light">
            <div className="max-w-7xl mx-auto px-6 pt-7 pb-4">
                {/* Top */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-6">
                    {/* Brand */}
                    <div className="lg:col-span-2 space-y-3">
                        <div className="flex items-center">
                            <Image src="/mainlogo-light.png" alt="Orpedox Logo" width={100} height={28} className="h-7 w-auto opacity-95" />
                        </div>
                        <p className="text-stone-400 text-xs leading-relaxed max-w-xs">
                            Türkiye&apos;nin önde gelen %100 gerçek visco medikal yastık ve
                            ortopedik destek ürünleri üreticisi. 15 yıllık kurumsal tedarik deneyimi.
                        </p>
                        <div className="flex gap-1.5">
                            {["CE", "ISO 9001", "TSE", "OEKO-TEX"].map((cert) => (
                                <div key={cert} className="px-2 py-0.5 rounded-md bg-stone-800 border border-stone-700 text-[10px] font-semibold text-stone-300">
                                    {cert}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    {Object.entries(links).map(([cat, items]) => (
                        <div key={cat}>
                            <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-stone-500 mb-2">{cat}</h4>
                            <ul className="space-y-0.5">
                                {items.map(({ label, href }) => (
                                    <li key={label}>
                                        <Link href={href} className="text-xs text-stone-400 hover:text-stone-200 transition-colors">
                                            {label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div className="pt-3 border-t border-stone-800 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] text-stone-600">
                    <p>© {new Date().getFullYear()} ORPEDOX POLİÜRETAN SÜNGER SAN. TİC. LTD. ŞTİ.</p>
                    <div className="flex gap-4">
                        <Link href="#" className="hover:text-stone-400 transition-colors">Gizlilik Politikası</Link>
                        <Link href="#" className="hover:text-stone-400 transition-colors">Kullanım Koşulları</Link>
                        <Link href="#" className="hover:text-stone-400 transition-colors">KVKK</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

