
const Process = () => {
    return (
        <section className="bg-white dark:bg-[#252025] py-20 px-4 md:px-10 lg:px-40">
            <div className="max-w-[1280px] w-full mx-auto flex flex-col gap-12">
                <div className="text-center">
                    <h2 className="text-text-main dark:text-white text-3xl font-bold tracking-tight">Nasıl İlerliyor?</h2>
                    <p className="text-text-muted mt-2 max-w-2xl mx-auto">Terapi yolculuğunuzda sizi nelerin beklediğini şeffaflıkla paylaşıyoruz.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connector Line (Desktop Only) */}
                    <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gray-100 dark:bg-gray-800 z-0"></div>

                    {/* Step 1 */}
                    <div className="relative z-10 flex flex-col items-center text-center gap-4">
                        <div className="size-24 rounded-full bg-background-light dark:bg-background-dark border-4 border-white dark:border-[#252025] flex items-center justify-center shadow-soft">
                            <span className="material-symbols-outlined text-primary text-4xl">contact_mail</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">1. İletişim ve Başvuru</h3>
                            <p className="text-sm text-text-muted px-4">Web sitemizden veya telefonla randevu talebinizi oluşturun. Size en uygun zamanı belirleyelim.</p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative z-10 flex flex-col items-center text-center gap-4">
                        <div className="size-24 rounded-full bg-background-light dark:bg-background-dark border-4 border-white dark:border-[#252025] flex items-center justify-center shadow-soft">
                            <span className="material-symbols-outlined text-secondary text-4xl">clinical_notes</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">2. Ön Değerlendirme</h3>
                            <p className="text-sm text-text-muted px-4">İlk görüşmede ihtiyaçlarınızı ve beklentilerinizi dinleyerek size özel bir yol haritası çıkarıyoruz.</p>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative z-10 flex flex-col items-center text-center gap-4">
                        <div className="size-24 rounded-full bg-background-light dark:bg-background-dark border-4 border-white dark:border-[#252025] flex items-center justify-center shadow-soft">
                            <span className="material-symbols-outlined text-primary text-4xl">healing</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-text-main dark:text-white mb-2">3. Terapi Süreci</h3>
                            <p className="text-sm text-text-muted px-4">Belirlenen aralıklarla yapılan seanslarla iyileşme ve farkındalık yolculuğuna başlıyoruz.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Process;
