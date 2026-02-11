
const Hero = () => {
    return (
        <section className="relative w-full overflow-hidden">
            {/* Abstract Background Decoration */}
            <div className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-3xl -z-10"></div>

            <div className="layout-container px-4 md:px-10 lg:px-40 py-12 md:py-20 flex justify-center">
                <div className="layout-content-container flex flex-col max-w-[1280px] w-full">
                    <div className="@container">
                        <div className="flex flex-col-reverse lg:flex-row gap-12 items-center">
                            {/* Text Content */}
                            <div className="flex flex-col gap-8 flex-1 text-center lg:text-left">
                                <div className="flex flex-col gap-4">
                                    <div className="inline-flex items-center gap-2 self-center lg:self-start bg-white border border-secondary/20 px-3 py-1 rounded-full w-fit shadow-sm">
                                        <span className="material-symbols-outlined text-secondary text-[18px]">verified</span>
                                        <span className="text-secondary text-xs font-semibold tracking-wide uppercase">Profesyonel Destek</span>
                                    </div>
                                    <h1 className="text-text-main dark:text-white text-4xl lg:text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight">
                                        Ruh sağlığınız için <span className="text-primary">güvenli</span> ve <span className="text-secondary">profesyonel</span> bir alan
                                    </h1>
                                    <p className="text-text-muted dark:text-gray-400 text-lg lg:text-xl font-light leading-relaxed max-w-[600px] mx-auto lg:mx-0">
                                        Bilimsel yaklaşımlar ve etik değerler ışığında, kendinizi keşfetme yolculuğunuzda yanınızdayız.
                                    </p>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                    <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-secondary text-white text-base font-bold shadow-lg shadow-secondary/20 hover:bg-secondary/90 transition-all transform hover:-translate-y-0.5">
                                        Hizmetleri İncele
                                    </button>
                                    <button className="flex items-center justify-center rounded-lg h-12 px-8 bg-white border border-gray-200 text-text-main text-base font-medium hover:bg-gray-50 transition-colors">
                                        Bize Ulaşın
                                    </button>
                                </div>
                            </div>

                            {/* Image */}
                            <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
                                <div className="relative w-full max-w-[500px] aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10"></div>
                                    <div className="w-full h-full bg-cover bg-center"
                                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqXQDVkX2yx9_JNXKspPCFo0i6n_t1MbbYCXNIsNsDazqU9TpGZCHxIU-iKUIR0ahZz1UuiNQf52U8K-73djiaGZuT3MajmX6OQAAyYq5tvuE6zGcGBjYGfORznVjrrJGew-j4faKPeYW4hOiyV9JzEGANMII58uTSJSgH30XYR6S_uoNUYNu1q_YP9ikRUPpTLY1Utce5nZq76HQCKtQIByj9L6CwwydR4dcRsr9f9Dk1vnnVVimj61Na4uoJ3FJ0BcDd7mLRLbaQ')" }}
                                    >
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
