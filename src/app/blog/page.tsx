
export default function BlogPage() {
    return (
        <main className="flex-1 w-full">
            {/* Hero Section */}
            <section className="relative bg-background-light dark:bg-background-dark px-4 lg:px-40 py-16 lg:py-24 flex justify-center">
                <div className="layout-content-container flex flex-col max-w-[1200px] w-full items-center text-center gap-8">
                    <div className="max-w-3xl space-y-6">
                        <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary tracking-wide">
                            Blog ve Kaynaklar
                        </span>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-text-main-light dark:text-white leading-[1.15]">
                            Zihinsel Sağlığınız İçin<br />Güvenilir Rehber
                        </h1>
                        <p className="text-lg text-text-muted-light dark:text-text-muted-dark max-w-2xl mx-auto leading-relaxed">
                            Uzman psikologlarımız tarafından hazırlanan, kişisel gelişiminiz ve ruh sağlığınız için bilimsel temelli makaleler ve ipuçları.
                        </p>
                    </div>
                    <div className="w-full max-w-lg mt-6 relative group">
                        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none text-text-muted-light">
                            <span className="material-symbols-outlined text-primary/60">search</span>
                        </div>
                        <input type="text" placeholder="Makale, konu veya yazar ara..." className="block w-full rounded-2xl border-none bg-white dark:bg-[#1a3634] py-4 pl-14 pr-4 text-text-main-light dark:text-white shadow-xl shadow-teal-900/5 dark:shadow-black/20 focus:ring-2 focus:ring-primary/50 placeholder:text-gray-400 text-lg transition-shadow duration-300" />
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="sticky top-[73px] z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-teal-100/50 dark:border-teal-900/50 py-4">
                <div className="px-4 lg:px-40 flex justify-center">
                    <div className="w-full max-w-[1200px] overflow-x-auto no-scrollbar">
                        <div className="flex gap-3 min-w-max pb-1">
                            <button className="rounded-full bg-primary text-white px-6 py-2.5 text-sm font-medium shadow-md shadow-primary/20 transition-transform hover:scale-105 active:scale-95">
                                Tümü
                            </button>
                            {['Depresyon', 'Kaygı & Stres', 'İlişkiler', 'Uyku', 'Ebeveynlik', 'Mindfulness'].map((cat) => (
                                <button key={cat} className="rounded-full bg-white dark:bg-[#1a3634] border border-gray-200 dark:border-gray-700 text-text-muted-light dark:text-gray-400 px-6 py-2.5 text-sm font-medium hover:border-primary hover:text-primary dark:hover:text-primary hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all active:scale-95">
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="px-4 lg:px-40 py-12 flex justify-center">
                <div className="w-full max-w-[1200px]">
                    <h3 className="text-2xl font-bold mb-8 text-text-main-light dark:text-white flex items-center gap-2 tracking-tight">
                        <span className="material-symbols-outlined text-primary">star</span>
                        Öne Çıkan Yazı
                    </h3>
                    <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-[#1a3634] shadow-sm hover:shadow-2xl hover:shadow-teal-900/10 transition-all duration-300 border border-gray-100 dark:border-gray-800">
                        <div className="flex flex-col md:flex-row h-full">
                            <div className="md:w-3/5 h-64 md:h-auto relative overflow-hidden">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCj3CnhVl94OaBfw4aiO0WTw8av_2SvJsya06NGlWLhttEfpl6s5b7S5df3h57RM3s6PvhTZQv6vJSb0nVcb6RSwmuzN-NCCIBJX_6xWZm2LKdRPeVHN3-k0xW_MddgYKXrbw_q4nedgbmtswOnao39eO7ttdaSegsnnS-xDWXbXEPE40wO9krI5UTzKBNrN0M-cWhNAEgDzj0P_jGjQguavZBb2IBYZuqgK7sOg3r_1WdbSWuL3NU34JiimgUoMuyqBQlMWs8VdEtE")' }}></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r md:from-transparent md:to-black/20"></div>
                            </div>
                            <div className="flex flex-1 flex-col justify-center p-8 md:p-12 gap-5">
                                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-primary">
                                    <span>Modern Yaşam</span>
                                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                                    <span>8 dk okuma</span>
                                </div>
                                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-text-main-light dark:text-white leading-tight group-hover:text-primary transition-colors">
                                    Tükenmişlik Sendromu ile Başa Çıkma Yolları
                                </h2>
                                <p className="text-text-muted-light dark:text-gray-400 text-base md:text-lg line-clamp-3 leading-relaxed">
                                    Modern iş hayatının getirdiği yoğun stres ve beklentilerle nasıl başa çıkabilirsiniz? Uzmanlarımızdan tükenmişlik belirtilerini tanıma ve önleme rehberi.
                                </p>
                                <div className="pt-6 flex items-center justify-between border-t border-gray-100 dark:border-gray-800 mt-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden ring-2 ring-white dark:ring-[#1a3634]">
                                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBaTbvX-R2j-cLcXhYce6xbL5YnWnsM91RKq9jyeZgHMHLNbcz_aJLl01i7uBNXgpKmrN1gFqpeCXWetfrIWKM5VEQ0JvpoPgC8fn5CpUfINjJJg2vsqTh2oSHb0hKt1FoYXtt9vAjPQbgA1Pw4eIeOunGWLp5uC4lK1oe0m_90m094e4aNDJMdURVp9QVLiFxIv4THpInARl8fSmyhpKf-5jm9dQDqAH7YJ29jLZaqjyCJ5r0LPOOz158p_758RA0iPj6FVIFx_fI9" alt="Author" className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-text-main-light dark:text-white">Klinik Psk. Ayşe Yılmaz</span>
                                            <span className="text-xs text-text-muted-light dark:text-gray-400">12 Ekim 2023</span>
                                        </div>
                                    </div>
                                    <span className="inline-flex items-center justify-center rounded-full bg-teal-50 dark:bg-teal-900/30 p-3 text-primary group-hover:bg-primary group-hover:text-white transition-all transform group-hover:rotate-[-45deg] duration-300">
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Latest Posts Grid */}
            <section className="px-4 lg:px-40 pb-24 flex justify-center">
                <div className="w-full max-w-[1200px]">
                    <h3 className="text-2xl font-bold mb-8 text-text-main-light dark:text-white tracking-tight">Son Eklenenler</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {/* Post 1 */}
                        <article className="group flex flex-col h-full bg-white dark:bg-[#1a3634] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800">
                            <div className="h-56 overflow-hidden relative">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAL3OJ9uMIqfExNUp_s6dKvu4l_WGKfddV117D0TtJnSGWIK4HrjTwIENqreoyFm0P7SP8nHmJaX833c9KEECxL7-_VjTV883MSvaK66goJEkplQZaToWNEQDlJEE721VUh_oMNmBl0AceFRvdF6v744d749Dz6f3VrwnLTuMv25xW0xsA9ahgPGw8M1t6Iv6WoKm3LDmFl8MW5euIh65vAOEAP8ZC8u6VrIjDxXk4XYW2o0XUpI5qcba2w6HbnJWCOw3gIyzOLCtON")' }}></div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 dark:bg-black/80 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full text-text-main-light dark:text-white shadow-sm">Uyku</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-1 p-6 gap-4">
                                <div className="text-xs text-text-muted-light dark:text-gray-400 flex items-center gap-2 font-medium">
                                    <span className="material-symbols-outlined text-[18px] text-primary">schedule</span> 5 dk okuma
                                </div>
                                <h3 className="text-xl font-bold text-text-main-light dark:text-white group-hover:text-primary transition-colors leading-snug">
                                    Uyku Hijyeni: Kaliteli Bir Uyku İçin 5 Altın Kural
                                </h3>
                                <p className="text-sm text-text-muted-light dark:text-gray-400 line-clamp-2 leading-relaxed">
                                    Sabahları yorgun mu uyanıyorsunuz? Daha dinç hissetmek için yatak odanızda yapmanız gereken değişiklikler.
                                </p>
                                <div className="mt-auto pt-4 flex items-center text-primary font-semibold text-sm">
                                    Devamını Oku <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </article>

                        {/* Post 2 */}
                        <article className="group flex flex-col h-full bg-white dark:bg-[#1a3634] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800">
                            {/* Same structure as above... I'll save lines by skipping redundant repetitive content if allows, but better to be complete */}
                            <div className="h-56 overflow-hidden relative">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBxIZf1b9rUvWx-LwlZ6A2rDNcGh06A150cyR__qQsu5Ibis-Qp1xzS0yTGER3neZreoqNHC5V4INOcd7_cKfdPP5yAMlBcru34XGKNrseUo1BkrF4126g78A2G97MJoGXTy7BXIWnkJCncoo2TWxAptmn6-9-cRZv6QgHKwWU14X6ePcfc0ooauLg3S4myATw2Vj6F03BJBmtQJQ0z-WjjgzKeV8Chh9wwCkSCAuLhN9vcxJX465Huslz0nNL-Ah6tOQ1kH4k54JGQ")' }}></div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 dark:bg-black/80 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full text-text-main-light dark:text-white shadow-sm">İlişkiler</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-1 p-6 gap-4">
                                <div className="text-xs text-text-muted-light dark:text-gray-400 flex items-center gap-2 font-medium">
                                    <span className="material-symbols-outlined text-[18px] text-primary">schedule</span> 6 dk okuma
                                </div>
                                <h3 className="text-xl font-bold text-text-main-light dark:text-white group-hover:text-primary transition-colors leading-snug">
                                    Sağlıklı İletişim: Dinlemeyi Öğrenmek
                                </h3>
                                <p className="text-sm text-text-muted-light dark:text-gray-400 line-clamp-2 leading-relaxed">
                                    İlişkilerde yaşanan sorunların çoğu dinlememekten kaynaklanır. Aktif dinleme teknikleri ile bağlarınızı güçlendirin.
                                </p>
                                <div className="mt-auto pt-4 flex items-center text-primary font-semibold text-sm">
                                    Devamını Oku <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </article>

                        {/* Post 3 */}
                        <article className="group flex flex-col h-full bg-white dark:bg-[#1a3634] rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-1 transition-all duration-300 border border-gray-100 dark:border-gray-800">
                            <div className="h-56 overflow-hidden relative">
                                <div className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDRFpVx-4Ve9wsa7CoGZPWG1xsgL61xx8darj-0IJ1zpXb6O-n5wGNaj-8fPvA_YM8Q_EPjOk_WNrRpF7MLJKey9N2vqaqiM085LV_LCax8DCAy7DDjvqlK7g2Jtm0AT4FtlC07KVZehn8pyoVZsIx2gMpTqoQLV5ZERDZj4q2FMpesCwFr-DEOYvISQLPiW4JSL3Jqd4YcZiesyr-FIhbuasD-LkR7zL1SdAFFZxq_AsOfdTflwkX4uY-ctofJVKBtvMAqucIaDjt9")' }}></div>
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 dark:bg-black/80 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full text-text-main-light dark:text-white shadow-sm">Ebeveynlik</span>
                                </div>
                            </div>
                            <div className="flex flex-col flex-1 p-6 gap-4">
                                <div className="text-xs text-text-muted-light dark:text-gray-400 flex items-center gap-2 font-medium">
                                    <span className="material-symbols-outlined text-[18px] text-primary">schedule</span> 10 dk okuma
                                </div>
                                <h3 className="text-xl font-bold text-text-main-light dark:text-white group-hover:text-primary transition-colors leading-snug">
                                    Çocuklarda Duygu Düzenleme Becerileri
                                </h3>
                                <p className="text-sm text-text-muted-light dark:text-gray-400 line-clamp-2 leading-relaxed">
                                    Çocuğunuzun öfke nöbetleri ile nasıl başa çıkabilirsiniz? Duygusal zekayı geliştirmek için ebeveynlere pratik öneriler.
                                </p>
                                <div className="mt-auto pt-4 flex items-center text-primary font-semibold text-sm">
                                    Devamını Oku <span className="material-symbols-outlined text-[18px] ml-1 group-hover:translate-x-1 transition-transform">arrow_forward</span>
                                </div>
                            </div>
                        </article>

                    </div>

                    <div className="mt-16 flex justify-center">
                        <button className="flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1a3634] px-8 py-3.5 text-sm font-bold text-text-main-light dark:text-white hover:border-primary hover:text-primary shadow-sm hover:shadow-lg transition-all duration-300">
                            Daha Fazla Göster
                            <span className="material-symbols-outlined text-[18px]">expand_more</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="bg-gradient-to-br from-teal-50 to-white dark:from-[#1a3634] dark:to-background-dark py-24 px-4 lg:px-40 flex justify-center border-y border-teal-100 dark:border-teal-900">
                <div className="max-w-[1200px] w-full flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="md:w-1/2 space-y-6">
                        <div className="flex items-center gap-2 text-primary font-bold bg-white dark:bg-[#1a3634] px-3 py-1 rounded-full w-fit shadow-sm">
                            <span className="material-symbols-outlined text-lg">mail</span>
                            <span className="uppercase text-xs tracking-wider">Haftalık Bülten</span>
                        </div>
                        <h2 className="text-3xl lg:text-4xl font-bold text-text-main-light dark:text-white tracking-tight">Zihinsel Sağlık İpuçları Kutunuzda</h2>
                        <p className="text-text-muted-light dark:text-gray-400 text-lg leading-relaxed">
                            Her hafta uzmanlarımızdan derlediğimiz en yeni makaleleri, rahatlama egzersizlerini ve klinik duyurularını kaçırmayın.
                        </p>
                    </div>
                    <div className="md:w-1/2 w-full max-w-md">
                        <form className="flex flex-col sm:flex-row gap-3">
                            <input type="email" placeholder="E-posta adresiniz" className="flex-1 rounded-xl border-gray-200 dark:border-gray-700 bg-white dark:bg-background-dark py-4 px-5 focus:border-primary focus:ring-primary dark:text-white shadow-sm" />
                            <button type="button" className="bg-primary text-white font-bold py-4 px-8 rounded-xl hover:bg-primary-dark transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30">
                                Abone Ol
                            </button>
                        </form>
                        <p className="text-xs text-text-muted-light mt-4 opacity-70">
                            Spam göndermiyoruz. İstediğiniz zaman abonelikten çıkabilirsiniz.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
}
