
const DoctorProfile = () => {
    return (
        <section id="about" className="py-20 px-4 md:px-10 lg:px-40 flex justify-center">
            <div className="max-w-[1024px] w-full bg-white dark:bg-[#252025] rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                <div className="w-full md:w-2/5 relative h-[400px] md:h-auto">
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqcskEfWoQMvh_z0uUJpYmg9iNJ_2k25efmyQwPJdxaNgL5cXbjBTbRiPT8Eg_aNL8hk7OgNHxFMHyg-CTacoWG2rCqn-9x0rxYydrRZdG9MXzpm_B5AHdnIqVAnEr1tdpxAL0xiABztDQf38bZoaujYSwd0wXU4Od8RAwYagw9lm8cBVyd5vTyg9aj7q-MR8ANPS2NekQji8GPVhxaKmFBJoNydLUe80t-PZMG9PHraXPd9noXlX2omFl67ukrcROPZrwLcHbLzNd')" }}>
                    </div>
                </div>

                <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center gap-6">
                    <div>
                        <span className="text-secondary font-bold tracking-wider text-xs uppercase mb-2 block">Kurucu Psikolog</span>
                        <h2 className="text-3xl font-bold text-text-main dark:text-white mb-1">Uzm. Psk. Zeynep Kaya</h2>
                        <p className="text-text-muted italic">Klinik Psikolog</p>
                    </div>

                    <p className="text-text-main dark:text-gray-300 leading-relaxed">
                        "Her bireyin hikayesi biriciktir ve duyulmayı hak eder. 15 yılı aşkın klinik deneyimimle, danışanlarımın iç dünyalarına yaptıkları yolculukta onlara güvenli bir rehberlik sunmayı amaçlıyorum. Orkide Psikoloji'de önceliğimiz, insan onuruna yakışır, etik ve bilimsel bir tedavi sürecidir."
                    </p>

                    <div className="flex gap-8 pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div>
                            <p className="text-2xl font-bold text-primary">15+</p>
                            <p className="text-xs text-text-muted uppercase tracking-wide">Yıl Deneyim</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">5000+</p>
                            <p className="text-xs text-text-muted uppercase tracking-wide">Seans</p>
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-primary">%98</p>
                            <p className="text-xs text-text-muted uppercase tracking-wide">Memnuniyet</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DoctorProfile;
