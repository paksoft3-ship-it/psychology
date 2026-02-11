
export default function ContactPage() {
    return (
        <main className="flex-1 flex flex-col items-center">
            <div className="w-full max-w-[1280px] px-6 lg:px-20 py-10 lg:py-16">

                {/* Header Section */}
                <div className="flex flex-col gap-6 mb-16 max-w-[800px]">
                    <h1 className="text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em] text-gray-900 dark:text-white">
                        Bizimle İletişime Geçin
                    </h1>
                    <p className="text-lg text-gray-500 dark:text-gray-300 font-normal leading-relaxed max-w-2xl">
                        Size nasıl yardımcı olabiliriz? Sorularınız, randevu talepleriniz veya sadece tanışmak için aşağıdaki kanallardan bize ulaşabilirsiniz.
                    </p>
                </div>

                {/* Contact Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                    <a href="tel:+902121234567" className="group flex flex-col justify-between h-full p-8 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                        <div>
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl">call</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Telefon</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Hafta içi 09:00 - 18:00</p>
                        </div>
                        <p className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">+90 212 123 45 67</p>
                    </a>

                    <a href="https://wa.me/905551234567" target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between h-full p-8 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                        <div>
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl">chat</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">WhatsApp</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Hızlı mesajlaşma hattı</p>
                        </div>
                        <p className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors">+90 555 123 45 67</p>
                    </a>

                    <a href="mailto:info@orkidepsikoloji.com" className="group flex flex-col justify-between h-full p-8 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                        <div>
                            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined text-3xl">mail</span>
                            </div>
                            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">E-posta</h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">Genel bilgi ve talepler</p>
                        </div>
                        <p className="text-lg font-medium text-gray-900 dark:text-white group-hover:text-primary transition-colors break-words">info@orkidepsikoloji.com</p>
                    </a>
                </div>

                {/* Form and Map Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                    {/* Contact Form */}
                    <div className="lg:col-span-7 flex flex-col gap-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Mesaj Gönderin</h2>
                            <p className="text-gray-500 dark:text-gray-400">Formu doldurun, size en kısa sürede dönüş yapalım.</p>
                        </div>

                        <form className="flex flex-col gap-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Adınız Soyadınız</span>
                                    <input type="text" placeholder="Adınız Soyadınız" className="w-full h-12 px-4 rounded-lg border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
                                </label>
                                <label className="flex flex-col gap-2">
                                    <span className="text-sm font-semibold text-gray-900 dark:text-white">Telefon Numaranız</span>
                                    <input type="tel" placeholder="05XX XXX XX XX" className="w-full h-12 px-4 rounded-lg border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
                                </label>
                            </div>

                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">E-posta Adresiniz</span>
                                <input type="email" placeholder="ornek@email.com" className="w-full h-12 px-4 rounded-lg border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all" />
                            </label>

                            <label className="flex flex-col gap-2">
                                <span className="text-sm font-semibold text-gray-900 dark:text-white">Mesajınız</span>
                                <textarea placeholder="Size nasıl yardımcı olabiliriz?" className="w-full min-h-[160px] p-4 rounded-lg border border-gray-200 dark:border-white/20 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary resize-y transition-all"></textarea>
                            </label>

                            <button type="button" className="mt-2 h-12 px-8 bg-primary hover:bg-primary/90 text-white font-bold rounded-lg shadow-lg shadow-primary/25 transition-all w-full md:w-auto self-start flex items-center justify-center gap-2">
                                <span>Gönder</span>
                                <span className="material-symbols-outlined text-sm">send</span>
                            </button>
                        </form>
                    </div>

                    {/* Address & Map */}
                    <div className="lg:col-span-5 flex flex-col gap-8 h-full">
                        <div>
                            <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">Adresimiz</h2>
                            <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-200 font-medium">
                                Orkide Psikoloji<br />
                                Nisbetiye Mahallesi, Aytar Caddesi<br />
                                Başlık Sokak, No: 3, Kat: 2<br />
                                Beşiktaş / İstanbul
                            </p>
                            <a href="#" className="inline-flex items-center gap-2 mt-4 text-primary font-bold text-sm hover:underline">
                                <span className="material-symbols-outlined text-lg">near_me</span>
                                Yol Tarifi Al
                            </a>
                        </div>

                        <div className="relative w-full aspect-square md:aspect-video lg:aspect-square rounded-xl overflow-hidden shadow-sm border border-gray-200 dark:border-white/10 group">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR6v8_uo0-ZblEHT5ObQ7gpXYKjHNyGy5bQj_yLgHtWif7bv_jArpwaRqjG5qSk6l5tKK77bv2Ah4EzGCc_ToGDDxk6skoUCLSu17Bq7cn6zbc9eN_qIv42L6tjDIJjwFuPTUJ8FKl3ALHaub_3uHdCMLm-xhPdek4GoO-vEH5TFB_9Jk_L8xQY-PmTpIegfCvPuySDAwTglzNsDL7M_dBTYOCZRarY8ZFTarvUIr7sW5-qOQ4SfBRpGVYdRbyQvjISwibssHHM6bX" alt="Orkide Psikoloji Location Map" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-white/90 dark:bg-black/80 backdrop-blur-sm p-3 rounded-full shadow-xl">
                                    <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-auto bg-teal-50 dark:bg-teal-900/30 border-l-4 border-primary rounded-r-lg p-6">
                            <div className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-primary mt-1">info</span>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1">Acil Durum Bilgisi</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                        Hayati tehlike içeren, acil tıbbi müdahale gerektiren durumlarda lütfen vakit kaybetmeden <strong>112</strong>'yi arayınız veya en yakın sağlık kuruluşunun acil servisine başvurunuz.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    );
}
