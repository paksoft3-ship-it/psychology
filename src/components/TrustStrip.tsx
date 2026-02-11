
const TrustStrip = () => {
    return (
        <section className="border-y border-gray-100 bg-white dark:bg-white/5">
            <div className="px-4 md:px-10 py-6 flex justify-center">
                <div className="flex flex-wrap gap-4 justify-center items-center max-w-[960px]">
                    <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-secondary/10 px-5 border border-secondary/10">
                        <span className="material-symbols-outlined text-secondary text-[20px]">balance</span>
                        <p className="text-secondary text-sm font-medium">Etik Değerler</p>
                    </div>
                    <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-secondary/10 px-5 border border-secondary/10">
                        <span className="material-symbols-outlined text-secondary text-[20px]">lock</span>
                        <p className="text-secondary text-sm font-medium">Mahremiyet</p>
                    </div>
                    <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-secondary/10 px-5 border border-secondary/10">
                        <span className="material-symbols-outlined text-secondary text-[20px]">psychology</span>
                        <p className="text-secondary text-sm font-medium">Uzman Kadro</p>
                    </div>
                    <div className="flex h-10 items-center justify-center gap-x-2 rounded-full bg-secondary/10 px-5 border border-secondary/10">
                        <span className="material-symbols-outlined text-secondary text-[20px]">laptop_mac</span>
                        <p className="text-secondary text-sm font-medium">Online Terapi</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TrustStrip;
