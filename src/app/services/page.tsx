
export default function ServicesPage() {
    return (
        <main className="flex-1 flex flex-col items-center w-full px-4 lg:px-40 py-8">
            <div className="w-full max-w-[960px] flex flex-col gap-8">

                {/* Page Heading */}
                <div className="flex flex-col gap-4 py-4 md:py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <h1 className="text-[#111318] dark:text-white text-4xl md:text-5xl font-black leading-tight tracking-[-0.033em]">
                        Hizmetlerimiz
                    </h1>
                    <p className="text-[#616f89] dark:text-gray-400 text-lg font-normal leading-relaxed max-w-2xl">
                        Bireysel ihtiyaçlarınıza özel, kanıta dayalı ve şefkatli psikiyatrik destek süreçleri. Sizin için en uygun tedavi planını birlikte oluşturuyoruz.
                    </p>
                </div>

                {/* Service Cards Container */}
                <div className="grid grid-cols-1 gap-6">

                    {/* Card 1: Psikiyatrik Değerlendirme */}
                    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a2332] p-6 md:p-10 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary/0 group-hover:bg-primary transition-all duration-300"></div>
                        <div className="flex flex-col lg:flex-row gap-10">
                            {/* Left: Content */}
                            <div className="flex flex-col gap-6 flex-1">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 text-primary mb-1">
                                        <span className="material-symbols-outlined text-3xl">psychology</span>
                                        <span className="text-xs font-bold uppercase tracking-wider text-primary/80 bg-primary/10 px-2 py-1 rounded">İlk Başvuru</span>
                                    </div>
                                    <h2 className="text-[#111318] dark:text-white text-2xl md:text-3xl font-bold leading-tight">
                                        Psikiyatrik Değerlendirme
                                    </h2>
                                    <p className="text-[#616f89] dark:text-gray-400 text-base leading-relaxed">
                                        İlk kez başvuran danışanlar için kapsamlı ruh sağlığı değerlendirmesi. Geçmişinizi, mevcut şikayetlerinizi ve ihtiyaçlarınızı anlamak için yapılan detaylı ve yapılandırılmış bir görüşme sürecidir. Tanı ve tedavi planı bu seansta şekillenir.
                                    </p>
                                </div>
                                <button className="flex w-fit items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-blue-700 text-white text-base font-bold transition-colors shadow-lg shadow-blue-500/20 mt-2">
                                    Randevu Al
                                </button>
                            </div>
                            {/* Right: Details Grid */}
                            <div className="flex-1 lg:max-w-[360px] flex flex-col gap-4">
                                {/* Detail Item */}
                                <div className="flex items-start gap-4 rounded-xl bg-background-light dark:bg-[#131b29] p-4 border border-transparent dark:border-gray-800">
                                    <div className="text-[#111318] dark:text-white bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm">
                                        <span className="material-symbols-outlined">account_circle</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[#111318] dark:text-white text-sm font-bold">Kimler İçin?</h3>
                                        <p className="text-[#616f89] dark:text-gray-400 text-sm">İlk kez randevu alanlar, yeni tanı arayanlar veya ikinci görüş almak isteyenler.</p>
                                    </div>
                                </div>
                                {/* Detail Item */}
                                <div className="flex items-start gap-4 rounded-xl bg-background-light dark:bg-[#131b29] p-4 border border-transparent dark:border-gray-800">
                                    <div className="text-[#111318] dark:text-white bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm">
                                        <span className="material-symbols-outlined">schedule</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[#111318] dark:text-white text-sm font-bold">Süre</h3>
                                        <p className="text-[#616f89] dark:text-gray-400 text-sm">60 Dakika</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: İlaç Yönetimi ve Takibi */}
                    <div className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-[#1a2332] p-6 md:p-10 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-primary/30">
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary/0 group-hover:bg-primary transition-all duration-300"></div>
                        <div className="flex flex-col lg:flex-row gap-10">
                            {/* Left: Content */}
                            <div className="flex flex-col gap-6 flex-1">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3 text-primary mb-1">
                                        <span className="material-symbols-outlined text-3xl">medication</span>
                                        <span className="text-xs font-bold uppercase tracking-wider text-primary/80 bg-primary/10 px-2 py-1 rounded">Takip</span>
                                    </div>
                                    <h2 className="text-[#111318] dark:text-white text-2xl md:text-3xl font-bold leading-tight">
                                        İlaç Yönetimi ve Takibi
                                    </h2>
                                    <p className="text-[#616f89] dark:text-gray-400 text-base leading-relaxed">
                                        Mevcut tedavi planınızın etkinliğini izlemek, yan etkileri değerlendirmek ve gerekli doz ayarlamalarını yapmak için düzenlenen kontrol seanslarıdır. İyileşme sürecinizin istikrarlı devam etmesini sağlar.
                                    </p>
                                </div>
                                <button className="flex w-fit items-center justify-center rounded-lg h-12 px-6 bg-primary hover:bg-blue-700 text-white text-base font-bold transition-colors shadow-lg shadow-blue-500/20 mt-2">
                                    Randevu Al
                                </button>
                            </div>
                            {/* Right: Details Grid */}
                            <div className="flex-1 lg:max-w-[360px] flex flex-col gap-4">
                                {/* Detail Item */}
                                <div className="flex items-start gap-4 rounded-xl bg-background-light dark:bg-[#131b29] p-4 border border-transparent dark:border-gray-800">
                                    <div className="text-[#111318] dark:text-white bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm">
                                        <span className="material-symbols-outlined">clinical_notes</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[#111318] dark:text-white text-sm font-bold">Kimler İçin?</h3>
                                        <p className="text-[#616f89] dark:text-gray-400 text-sm">Mevcut hastalar, düzenli ilaç kullananlar ve takip tedavisi görenler.</p>
                                    </div>
                                </div>
                                {/* Detail Item */}
                                <div className="flex items-start gap-4 rounded-xl bg-background-light dark:bg-[#131b29] p-4 border border-transparent dark:border-gray-800">
                                    <div className="text-[#111318] dark:text-white bg-white dark:bg-gray-800 p-2 rounded-lg shadow-sm">
                                        <span className="material-symbols-outlined">schedule</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="text-[#111318] dark:text-white text-sm font-bold">Süre</h3>
                                        <p className="text-[#616f89] dark:text-gray-400 text-sm">30 Dakika</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Additional Info Section */}
                <div className="mt-8 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 p-3 rounded-full text-primary shrink-0">
                            <span className="material-symbols-outlined">info</span>
                        </div>
                        <div>
                            <h3 className="text-[#111318] dark:text-white font-bold text-lg">Sigorta ve Ödeme</h3>
                            <p className="text-[#616f89] dark:text-gray-400 text-sm mt-1">Özel sağlık sigortaları ile anlaşmamız hakkında bilgi almak için iletişime geçebilirsiniz.</p>
                        </div>
                    </div>
                    <a href="#" className="text-primary font-bold text-sm whitespace-nowrap hover:underline">
                        Detaylı Bilgi →
                    </a>
                </div>

            </div>
        </main>
    );
}
