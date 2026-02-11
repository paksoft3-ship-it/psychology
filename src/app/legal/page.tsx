
export default function LegalPage() {
    return (
        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

                {/* Sidebar Navigation (Sticky) */}
                <aside className="hidden lg:block lg:col-span-3">
                    <div className="sticky top-28 space-y-8">
                        <div className="bg-white dark:bg-[#2a1625] rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-[#181116] dark:text-white mb-1">İçindekiler</h3>
                                <p className="text-xs text-[#89617c]">Bölümler arası hızlı geçiş</p>
                            </div>
                            <nav className="space-y-1">
                                <a href="#kvkk" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/5 text-primary font-medium transition-all">
                                    <span className="material-symbols-outlined text-[20px]">description</span>
                                    <span className="text-sm">KVKK Metni</span>
                                </a>
                                <a href="#gizlilik" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-[20px]">lock</span>
                                    <span className="text-sm">Gizlilik Politikası</span>
                                </a>
                                <a href="#cerez" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-[20px]">cookie</span>
                                    <span className="text-sm">Çerez Politikası</span>
                                </a>
                                <a href="#iletisim" className="group flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-primary dark:hover:text-primary transition-all">
                                    <span className="material-symbols-outlined text-[20px]">mail</span>
                                    <span className="text-sm">Veri İletişimi</span>
                                </a>
                            </nav>
                        </div>

                        {/* Contact Card Mini */}
                        <div className="bg-primary/5 dark:bg-white/5 rounded-2xl p-6 border border-primary/10">
                            <span className="material-symbols-outlined text-primary text-3xl mb-3">support_agent</span>
                            <h4 className="font-bold text-sm text-[#181116] dark:text-white mb-2">Sorularınız mı var?</h4>
                            <p className="text-xs text-[#89617c] mb-4 leading-relaxed">Verilerinizle ilgili her türlü sorunuz için bize ulaşabilirsiniz.</p>
                            <a href="mailto:info@orkidepsikoloji.com" className="text-xs font-bold text-primary hover:underline">info@orkidepsikoloji.com →</a>
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <main className="lg:col-span-9 flex flex-col gap-10">

                    {/* Page Header */}
                    <div className="space-y-4 border-b border-gray-100 dark:border-gray-800 pb-8">
                        <div className="flex flex-col gap-3">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-300 text-xs font-bold w-fit">
                                <span className="material-symbols-outlined text-[16px]">verified_user</span>
                                Yasal Bilgilendirme
                            </span>
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#181116] dark:text-white tracking-tight leading-tight">Yasal Metinler ve KVKK</h1>
                            <p className="text-[#89617c] text-lg max-w-2xl leading-relaxed">
                                Kişisel verilerinizin güvenliği ve gizliliği bizim için en önemli önceliktir. Aşağıda yasal haklarınız, veri işleme süreçlerimiz ve politikalarımız hakkında detaylı ve şeffaf bilgi bulabilirsiniz.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-[#89617c] pt-2">
                            <span className="material-symbols-outlined text-[18px]">update</span>
                            <span>Son güncelleme: 15 Ekim 2023</span>
                        </div>
                    </div>

                    {/* Sections */}
                    <div className="space-y-16">

                        {/* KVKK Section */}
                        <section id="kvkk" className="scroll-mt-32">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <span className="material-symbols-outlined">description</span>
                                </div>
                                <h2 className="text-2xl font-bold text-[#181116] dark:text-white">KVKK Aydınlatma Metni</h2>
                            </div>
                            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                                <p>
                                    Orkide Psikoloji olarak, 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, veri sorumlusu sıfatıyla, kişisel verilerinizi aşağıda açıklanan amaçlar kapsamında; hukuka ve dürüstlük kurallarına uygun bir şekilde işleyebilecek, kaydedebilecek, saklayabilecek, sınıflandırabilecek, güncelleyebilecek ve mevzuatın izin verdiği hallerde üçüncü kişilere açıklayabilecek ve/veya devredebileceğiz.
                                </p>
                                <h3 className="text-lg font-bold text-[#181116] dark:text-white mt-6 mb-3">Kişisel Verilerin İşlenme Amaçları</h3>
                                <ul className="list-disc pl-5 space-y-2 marker:text-primary">
                                    <li>Psikolojik danışmanlık hizmetlerinin planlanması ve icrası.</li>
                                    <li>Randevu oluşturma, hatırlatma ve teyit süreçlerinin yürütülmesi.</li>
                                    <li>Hasta/Danışan kayıtlarının oluşturulması ve takibi.</li>
                                    <li>Yasal yükümlülüklerin yerine getirilmesi ve yetkili kurum/kuruluşlara bilgi verilmesi.</li>
                                    <li>Hizmet kalitesinin artırılmasına yönelik analizlerin yapılması.</li>
                                </ul>
                                <h3 className="text-lg font-bold text-[#181116] dark:text-white mt-6 mb-3">Kişisel Verilerin Toplanma Yöntemi</h3>
                                <p>
                                    Kişisel verileriniz; internet sitemiz, telefon görüşmeleri, e-posta yazışmaları ve ofisimizdeki fiziki görüşmeler aracılığıyla sözlü, yazılı veya elektronik ortamda toplanmaktadır.
                                </p>
                            </div>
                        </section>

                        <hr className="border-gray-100 dark:border-gray-800" />

                        {/* Privacy Policy Section */}
                        <section id="gizlilik" className="scroll-mt-32">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
                                    <span className="material-symbols-outlined">lock</span>
                                </div>
                                <h2 className="text-2xl font-bold text-[#181116] dark:text-white">Gizlilik Politikası</h2>
                            </div>
                            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                                <p>
                                    Orkide Psikoloji, danışan mahremiyetine en üst düzeyde önem verir. Tarafımızca yürütülen tüm seanslar ve görüşmeler, meslek etiği ilkeleri çerçevesinde tam bir gizlilik içinde gerçekleştirilir.
                                </p>
                                <p className="mt-4">
                                    Toplanan verileriniz, yasal zorunluluklar (örneğin; kişinin kendisine veya başkasına zarar verme ihtimali gibi hayati durumlar veya mahkeme kararı) haricinde hiçbir koşulda üçüncü şahıslarla paylaşılmaz. Dijital ortamda tutulan veriler, endüstri standardı şifreleme yöntemleri ile korunmaktadır.
                                </p>
                            </div>
                        </section>

                        <hr className="border-gray-100 dark:border-gray-800" />

                        {/* Cookie Policy Section */}
                        <section id="cerez" className="scroll-mt-32">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg text-orange-600 dark:text-orange-400">
                                    <span className="material-symbols-outlined">cookie</span>
                                </div>
                                <h2 className="text-2xl font-bold text-[#181116] dark:text-white">Çerez Politikası</h2>
                            </div>
                            <div className="prose prose-lg prose-slate dark:prose-invert max-w-none text-gray-600 dark:text-gray-300">
                                <p>
                                    Web sitemizde kullanıcı deneyimini iyileştirmek, site trafiğini analiz etmek ve performansı artırmak amacıyla çerezler (cookies) kullanılmaktadır. Çerezler, tarayıcınız aracılığıyla cihazınıza yerleştirilen küçük metin dosyalarıdır.
                                </p>
                                <div className="bg-gray-50 dark:bg-[#2a1625] border border-gray-100 dark:border-gray-800 rounded-xl p-6 mt-6">
                                    <h4 className="font-bold text-[#181116] dark:text-white mb-3">Kullandığımız Çerez Türleri:</h4>
                                    <div className="space-y-4">
                                        <div className="flex gap-4">
                                            <span className="material-symbols-outlined text-[#89617c] shrink-0">check_circle</span>
                                            <div>
                                                <span className="font-semibold block text-[#181116] dark:text-white">Zorunlu Çerezler</span>
                                                <span className="text-sm">Sitenin temel fonksiyonlarının çalışması için gereklidir.</span>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <span className="material-symbols-outlined text-[#89617c] shrink-0">analytics</span>
                                            <div>
                                                <span className="font-semibold block text-[#181116] dark:text-white">Analiz Çerezleri</span>
                                                <span className="text-sm">Ziyaretçi sayıları ve trafik kaynaklarını ölçmemize yarar.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-4 text-sm text-[#89617c]">
                                    Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman değiştirebilirsiniz. Ancak, zorunlu çerezleri engellemeniz durumunda sitenin bazı özellikleri çalışmayabilir.
                                </p>
                            </div>
                        </section>

                        <hr className="border-gray-100 dark:border-gray-800" />

                        {/* Contact Section */}
                        <section id="iletisim" className="scroll-mt-32">
                            <div className="bg-gradient-to-br from-primary/10 via-background-light to-background-light dark:from-primary/20 dark:to-background-dark rounded-2xl p-8 border border-primary/20">
                                <div className="flex flex-col md:flex-row gap-8 items-start">
                                    <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-[#181116] dark:text-white mb-3">Veri Sahibi Olarak Haklarınız</h2>
                                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                                            KVKK'nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını öğrenme, eksik/yanlış işlenmişse düzeltilmesini isteme haklarına sahipsiniz.
                                        </p>
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <a href="mailto:kvkk@orkidepsikoloji.com" className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                                                <span className="material-symbols-outlined">mail</span>
                                                Başvuru Yapın
                                            </a>
                                            <button className="inline-flex items-center justify-center gap-2 bg-white dark:bg-white/10 hover:bg-gray-50 dark:hover:bg-white/20 text-[#181116] dark:text-white border border-gray-200 dark:border-gray-700 font-medium py-3 px-6 rounded-lg transition-colors">
                                                <span className="material-symbols-outlined">download</span>
                                                Başvuru Formunu İndir
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>

                    </div>
                </main>
            </div>
        </main>
    );
}
