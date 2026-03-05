export default function Navigation() {
    const scrollToTop = (e) => {
        e.preventDefault();
        document.querySelector('.overflow-y-scroll').scrollTo({ top: 0, behavior: 'smooth' });
    };

    const scrollToAbout = (e) => {
        e.preventDefault();
        const container = document.querySelector('.overflow-y-scroll');
        container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
    };

    return (
        <nav className="fixed inset-0 pointer-events-none z-40 flex flex-col justify-between font-primary text-[14px]">

            {/* Top Letterbox Bar */}
            <div className="w-full bg-brand-bg/90 backdrop-blur-sm p-4 md:p-8 flex justify-between items-start pointer-events-auto border-b border-brand-text/10">
                <a href="#" onClick={scrollToTop} className="uppercase tracking-widest font-bold tracking-[0.2em] hover:text-brand-bg hover:bg-brand-text px-2 py-1 transition-all duration-300">
                    Jamie Jenkinson
                </a>

                <div className="flex gap-4 md:gap-8">
                    <div className="flex flex-col text-right">
                        <a href="#" onClick={scrollToTop} className="hover:text-brand-bg hover:bg-brand-text px-2 py-1 transition-all duration-300">WORK</a>
                    </div>

                    <div className="flex flex-col text-right">
                        <a href="#" onClick={scrollToAbout} className="hover:text-brand-bg hover:bg-brand-text px-2 py-1 transition-all duration-300">
                            ABOUT
                        </a>
                    </div>

                    <div className="flex flex-col text-right">
                        <a href="mailto:hello@jamiejenkinson.com" className="hover:text-brand-bg hover:bg-brand-text px-2 py-1 transition-all duration-300">
                            CONTACT
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Letterbox Bar (Optional, completes the cinematic framing) */}
            <div className="w-full h-16 md:h-24 bg-brand-bg/90 backdrop-blur-sm pointer-events-auto border-t border-brand-text/10 flex items-center justify-between px-4 md:px-8">
                <div className="text-[10px] md:text-xs opacity-50 uppercase tracking-widest">Editor</div>
                <div className="text-[10px] md:text-xs opacity-50 uppercase tracking-widest">© 2026</div>
            </div>
        </nav>
    );
}
