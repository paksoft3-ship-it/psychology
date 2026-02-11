import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
    return (
        <header className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-[#f3f2f3] dark:bg-background-dark/90 dark:border-white/10">
            <div className="px-4 md:px-10 py-3 max-w-[1280px] mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3">
                    <div className="size-8 text-primary bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="material-symbols-outlined">local_florist</span>
                    </div>
                    <h2 className="text-text-main dark:text-white text-lg font-bold tracking-tight">Orkide Psikoloji</h2>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Ana Sayfa</Link>
                    <Link href="/about" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Hakkımızda</Link>
                    <Link href="/services" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Hizmetler</Link>
                    <Link href="/blog" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">Blog</Link>
                    <Link href="/contact" className="text-sm font-medium text-text-muted hover:text-primary transition-colors">İletişim</Link>
                </nav>
                <Link href="/contact" className="hidden md:flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                    Randevu Al
                </Link>
            </div>
        </header>
    );
};

export default Header;
