
export default function AboutPage() {
    return (
        <main className="flex-grow w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-8 lg:py-12 flex flex-col gap-8">

            {/* Hero Profile Card */}
            <section className="bg-white dark:bg-[#1a202c] rounded-2xl p-6 lg:p-10 shadow-sm border border-slate-100 dark:border-gray-800">
                <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
                    <div className="shrink-0 relative group">
                        <div className="w-32 h-32 md:w-48 md:h-48 rounded-full md:rounded-2xl overflow-hidden shadow-md ring-4 ring-background-light dark:ring-gray-700">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5CRUPimo8wx7kOpw4hj-XmOqmwF1O1M6oWd7_Ak4u0fVNq5RXORN1E3MrkOJuDpw2AwDOqsALhkAhtDLZ6YoPB-wNxo5E6UEVwh-qLrVh1T4ul6wVApCLuxkYOmmrKQlh1mDE-UqDO73W96A2_v2i8gcIG3a6ICpuLjJuYWs7-itfsnDvodRBTHDbZH-ad5Ceulc6lYghZ64Wp0jG2jzbXgvgtYrTPmj_bJw3J7JbDG9_iLoEW6f_2XZqC1LyuqpLvT92-DiVVpRw" alt="Dr. Ayşe Yılmaz" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full border-4 border-white dark:border-[#1a202c]">
                            <span className="material-symbols-outlined text-xl block">verified</span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 flex-1">
                        <div>
                            <span className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-primary dark:text-blue-200 text-xs font-bold uppercase tracking-wider rounded-full mb-2">Psikiyatri Uzmanı</span>
                            <h1 className="text-3xl md:text-4xl font-bold text-[#111318] dark:text-white tracking-tight">Uzm. Dr. Ayşe Yılmaz</h1>
                            <p className="text-lg text-[#616f89] dark:text-gray-400 font-medium mt-1">Psikoterapist & Klinik Araştırmacı</p>
                        </div>
                        <p className="text-[#475569] dark:text-gray-300 max-w-2xl leading-relaxed">
                            İnsan odaklı, bilimsel ve empatik bir yaklaşımla ruh sağlığı alanında 15 yılı aşkın deneyim. Her bireyin hikayesinin biricik olduğuna inanıyor, iyileşme yolculuğunuzda size eşlik ediyorum.
                        </p>
                        <div className="flex flex-wrap gap-4 mt-2">
                            <div className="flex items-center gap-2 text-sm text-[#616f89] dark:text-gray-400">
                                <span className="material-symbols-outlined text-primary text-[20px]">school</span>
                                <span>Hacettepe Tıp Fakültesi</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#616f89] dark:text-gray-400">
                                <span className="material-symbols-outlined text-primary text-[20px]">location_on</span>
                                <span>Ankara, Türkiye</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Two Column Layout: Biography vs Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                {/* Left Column: Biography (8 cols) */}
                <div className="lg:col-span-8 flex flex-col gap-8">

                    {/* Biography Content */}
                    <section className="bg-white dark:bg-[#1a202c] rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-gray-800">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-primary">
                                <span className="material-symbols-outlined">psychology</span>
                            </span>
                            <h2 className="text-2xl font-bold text-[#111318] dark:text-white">Terapi Yaklaşımım</h2>
                        </div>
                        <div className="prose prose-slate dark:prose-invert max-w-none text-[#334155] dark:text-gray-300 leading-7">
                            <p className="mb-4">
                                Hacettepe Üniversitesi Tıp Fakültesi'nden onur derecesiyle mezun olduktan sonra, insan zihninin karmaşık yapısına duyduğum derin merak beni psikiyatri alanına yönlendirdi. İhtisasım süresince sadece biyolojik tedavilere değil, konuşma terapisinin iyileştirici gücüne de odaklandım.
                            </p>
                            <p className="mb-4">
                                <strong>Bilişsel Davranışçı Terapi (BDT)</strong> ve <strong>Şema Terapi</strong> ekollerini benimseyerek, danışanlarıma bütüncül bir bakış açısıyla yaklaşıyorum. Semptomları baskılamak yerine, kök nedenleri anlamaya ve kalıcı değişimler yaratmaya inanıyorum. Terapi odasını, yargılamanın olmadığı, güvenli bir "keşif alanı" olarak görüyorum.
                            </p>
                            <p className="mb-6">
                                Amacım, kişinin kendi potansiyelini keşfetmesine rehberlik etmek ve zorluklarla başa çıkma becerilerini güçlendirmektir. Her seans, sizin hızınızda ve ihtiyaçlarınıza göre şekillenen bir işbirliği sürecidir.
                            </p>
                            <blockquote className="border-l-4 border-primary pl-4 italic text-lg text-[#111318] dark:text-gray-100 font-medium bg-background-light dark:bg-gray-800/50 py-4 pr-4 rounded-r-lg">
                                "Ruh sağlığı bir varış noktası değil, bir yolculuktur. Bu yolculukta pusulanız olmak için buradayım."
                            </blockquote>
                        </div>
                    </section>

                    {/* Quote / Philosophy Card */}
                    <section className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-8 border border-primary/10 flex flex-col sm:flex-row gap-6 items-center">
                        <div className="bg-white dark:bg-[#1a202c] p-4 rounded-full shadow-sm shrink-0">
                            <span className="material-symbols-outlined text-primary text-4xl">favorite</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-[#111318] dark:text-white mb-2">Empati Odaklı Bakış</h3>
                            <p className="text-[#334155] dark:text-gray-300 text-sm leading-relaxed">
                                Bilimsel doğrularla insani değerleri harmanlayan bir tedavi süreci. İlaç tedavisinin gerektiği yerde biyolojik, dinlemenin gerektiği yerde psikoterapötik destek.
                            </p>
                        </div>
                    </section>
                </div>

                {/* Right Column: Timeline & Sidebar (4 cols) */}
                <div className="lg:col-span-4 flex flex-col gap-6 sticky top-24">

                    {/* Timeline Widget */}
                    <section className="bg-white dark:bg-[#1a202c] rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-gray-800">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-[#111318] dark:text-white">Eğitim ve Deneyim</h3>
                            <span className="material-symbols-outlined text-gray-400">history_edu</span>
                        </div>
                        <div className="relative pl-2">
                            {/* Vertical Line */}
                            <div className="absolute left-[7px] top-2 bottom-0 w-[2px] bg-slate-100 dark:bg-gray-700"></div>

                            {/* Timeline Items */}
                            <div className="relative pl-8 pb-8 group">
                                <div className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-white dark:border-[#1a202c] bg-primary shadow-sm z-10"></div>
                                <span className="text-primary text-sm font-bold tracking-wide">2021 - Günümüz</span>
                                <h4 className="text-[#111318] dark:text-white font-semibold mt-1">Orkide Psikoloji</h4>
                                <p className="text-sm text-[#616f89] dark:text-gray-400">Kurucu & Uzman Doktor</p>
                            </div>

                            <div className="relative pl-8 pb-8 group">
                                <div className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-white dark:border-[#1a202c] bg-slate-300 dark:bg-gray-600 z-10"></div>
                                <span className="text-[#616f89] dark:text-gray-400 text-sm font-semibold tracking-wide">2018</span>
                                <h4 className="text-[#111318] dark:text-white font-semibold mt-1">Bilişsel Davranışçı Terapi</h4>
                                <p className="text-sm text-[#616f89] dark:text-gray-400">Sertifikasyon Programı</p>
                            </div>

                            <div className="relative pl-8 pb-8 group">
                                <div className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-white dark:border-[#1a202c] bg-slate-300 dark:bg-gray-600 z-10"></div>
                                <span className="text-[#616f89] dark:text-gray-400 text-sm font-semibold tracking-wide">2015</span>
                                <h4 className="text-[#111318] dark:text-white font-semibold mt-1">Uzmanlık Eğitimi</h4>
                                <p className="text-sm text-[#616f89] dark:text-gray-400">Ankara Eğitim Araştırma Hastanesi</p>
                            </div>

                            <div className="relative pl-8 group">
                                <div className="absolute left-0 top-1.5 size-4 rounded-full border-4 border-white dark:border-[#1a202c] bg-slate-300 dark:bg-gray-600 z-10"></div>
                                <span className="text-[#616f89] dark:text-gray-400 text-sm font-semibold tracking-wide">2010</span>
                                <h4 className="text-[#111318] dark:text-white font-semibold mt-1">Tıp Fakültesi</h4>
                                <p className="text-sm text-[#616f89] dark:text-gray-400">Hacettepe Üniversitesi</p>
                            </div>
                        </div>
                    </section>

                    {/* Expertise Tags */}
                    <section className="bg-white dark:bg-[#1a202c] rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-gray-800">
                        <h3 className="text-lg font-bold text-[#111318] dark:text-white mb-4">Uzmanlık Alanları</h3>
                        <div className="flex flex-wrap gap-2">
                            {["Depresyon", "Anksiyete", "Panik Atak", "OKB", "Yeme Bozuklukları", "Çift Terapisi", "Şema Terapi"].map((tag) => (
                                <span key={tag} className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-50 dark:bg-gray-800 text-[#334155] dark:text-gray-300 border border-slate-100 dark:border-gray-700">{tag}</span>
                            ))}
                        </div>
                    </section>

                    {/* Contact CTA Widget */}
                    <section className="bg-[#1152d4] rounded-2xl p-6 shadow-lg text-white relative overflow-hidden">
                        {/* Abstract Gradient Pattern */}
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                        <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>

                        <h3 className="text-xl font-bold mb-2 relative z-10">İlk Adımı Atın</h3>
                        <p className="text-blue-100 text-sm mb-6 relative z-10">Kendinizi daha iyi hissetmek için bugün bir randevu oluşturun.</p>
                        <button className="w-full bg-white text-primary hover:bg-blue-50 font-bold py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 relative z-10 shadow-sm">
                            <span className="material-symbols-outlined text-[20px]">calendar_month</span>
                            <span>Online Randevu Al</span>
                        </button>
                    </section>

                </div>
            </div>
        </main>
    );
}
