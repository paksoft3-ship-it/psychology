import Link from 'next/link';

const Services = () => {
    return (
        <section id="services" className="px-4 md:px-10 lg:px-40 py-20 flex justify-center">
            <div className="max-w-[1280px] w-full flex flex-col gap-10">
                <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between px-4">
                    <div>
                        <h2 className="text-text-main dark:text-white text-3xl font-bold tracking-tight">Hizmetlerimiz</h2>
                        <p className="text-text-muted mt-2 text-lg">Size özel çözümler ve terapiler.</p>
                    </div>
                    <Link href="#" className="text-primary font-semibold text-sm hover:underline flex items-center gap-1">
                        Tümünü Gör <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Card 1 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">person</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Bireysel Terapi</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                Kişisel farkındalık, kaygı yönetimi ve duygusal denge için birebir profesyonel görüşmeler.
                            </p>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">diversity_3</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Çift Terapisi</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                İletişim problemlerini çözmek ve ilişki dinamiklerini güçlendirmek için güvenli bir ortam.
                            </p>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">sentiment_satisfied</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Ergen Psikolojisi</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                Gençlerin gelişim süreçlerinde karşılaştıkları zorluklara yönelik destekleyici yaklaşımlar.
                            </p>
                        </div>
                    </div>

                    {/* Card 4 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">psychology_alt</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Bilişsel Davranışçı Terapi</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                Düşünce ve davranış kalıplarını anlayarak daha sağlıklı başa çıkma mekanizmaları geliştirin.
                            </p>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">spa</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Mindfulness</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                Anı yaşama becerisi ve stres azaltma teknikleri ile zihinsel dinginliğe ulaşın.
                            </p>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="group flex flex-col gap-4 rounded-xl bg-white dark:bg-[#252025] p-8 shadow-card hover:shadow-soft transition-all duration-300 border border-transparent hover:border-primary/20">
                        <div className="size-12 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                            <span className="material-symbols-outlined text-3xl">child_care</span>
                        </div>
                        <div className="flex flex-col gap-2">
                            <h3 className="text-text-main dark:text-white text-xl font-bold">Oyun Terapisi</h3>
                            <p className="text-text-muted dark:text-gray-400 text-sm leading-relaxed">
                                Çocukların duygusal dünyasını oyun yoluyla ifade etmelerine ve iyileşmelerine destek.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
