import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-secondary text-white py-12">
            <div className="px-4 md:px-10 lg:px-40 max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="flex flex-col gap-4">
                    <Link href="/" className="flex items-center gap-3">
                        <div className="size-8 text-white bg-white/20 rounded-full flex items-center justify-center">
                            <span className="material-symbols-outlined">local_florist</span>
                        </div>
                        <h2 className="text-xl font-bold tracking-tight">Orkide Psikoloji</h2>
                    </Link>
                    <p className="text-white/80 text-sm leading-relaxed">
                        Bilimsel ve insani değerleri harmanlayan yaklaşımımızla, her bireyin biricik hikayesine saygı duyarak iyileşme yolculuğunuzda yanınızdayız.
                    </p>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-6">Hızlı Erişim</h3>
                    <ul className="flex flex-col gap-3 text-white/80 text-sm">
                        <li><Link href="/" className="hover:text-white transition-colors">Ana Sayfa</Link></li>
                        <li><Link href="/about" className="hover:text-white transition-colors">Hakkımızda</Link></li>
                        <li><Link href="/services" className="hover:text-white transition-colors">Hizmetlerimiz</Link></li>
                        <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
                        <li><Link href="/contact" className="hover:text-white transition-colors">İletişim</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-6">İletişim</h3>
                    <ul className="flex flex-col gap-4 text-white/80 text-sm">
                        <li className="flex items-start gap-3">
                            <span className="material-symbols-outlined mt-0.5">location_on</span>
                            <span>Nisbetiye Mah. Aytar Cad.<br />Başlık Sk. No:3 Beşiktaş/İst</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="material-symbols-outlined">call</span>
                            <a href="tel:+902121234567" className="hover:text-white transition-colors">+90 (212) 123 45 67</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="material-symbols-outlined">mail</span>
                            <a href="mailto:info@orkidepsikoloji.com" className="hover:text-white transition-colors">info@orkidepsikoloji.com</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-bold text-lg mb-6">Bülten</h3>
                    <p className="text-white/80 text-sm mb-4">
                        Güncel psikoloji makaleleri ve duyurular için bültenimize abone olun.
                    </p>
                    <form className="flex gap-2">
                        <input type="email" placeholder="E-posta adresiniz" className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-white focus:bg-white/20 flex-1" />
                        <button type="submit" className="bg-white text-secondary px-3 py-2 rounded-lg font-bold text-sm hover:bg-white/90 transition-colors">
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </form>
                </div>
            </div>
            <div className="px-4 md:px-10 lg:px-40 max-w-[1280px] mx-auto mt-12 pt-8 border-t border-white/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center text-xs text-white/60">
                <p>© 2023 Orkide Psikoloji. Tüm hakları saklıdır.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <Link href="/legal#gizlilik" className="hover:text-white">Gizlilik Politikası</Link>
                    <Link href="/legal#kvkk" className="hover:text-white">KVKK Aydınlatma Metni</Link>
                </div>
                <div className="mt-4 md:mt-0 opacity-70 hover:opacity-100 transition-opacity">
                    <a href="https://paksoft.com.tr" target="_blank" rel="noopener noreferrer">Developed by PakSoft</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
