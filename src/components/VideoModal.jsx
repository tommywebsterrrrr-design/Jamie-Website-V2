import { motion, AnimatePresence } from 'framer-motion';

export default function VideoModal({ isOpen, onClose, project }) {
    if (!isOpen || !project) return null;

    // Convert raw video links to embed format
    const getEmbedUrl = (url) => {
        if (!url) return '';
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname.includes('youtube.com')) {
                const videoId = urlObj.searchParams.get('v');
                return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;
            }
            if (urlObj.hostname.includes('vimeo.com')) {
                const parts = urlObj.pathname.split('/').filter(Boolean);
                const videoId = parts[0];
                const hash = parts[1] ? `?h=${parts[1]}&` : '?';
                return `https://player.vimeo.com/video/${videoId}${hash}autoplay=1&title=0&byline=0&portrait=0`;
            }
            return url;
        } catch (e) {
            return url;
        }
    };

    const embedUrl = getEmbedUrl(project.link);

    // Format title creatively (e.g., removing any file extensions or extra padding if needed)
    const displayTitle = project.title.replace(/\.[^/.]+$/, "").replace(/['"]/g, '');

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12 backdrop-blur-sm"
            >
                <div
                    className="absolute inset-0 cursor-pointer"
                    onClick={onClose}
                    aria-label="Close Modal"
                />

                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
                    className="relative w-full max-w-7xl aspect-video bg-black overflow-hidden shadow-2xl rounded-sm border border-brand-text/20 ring-1 ring-white/5"
                >
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-brand-text hover:text-black transition-colors rounded-full text-white backdrop-blur-md"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    <iframe
                        src={embedUrl}
                        className="w-full h-full"
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
                    />
                </motion.div>

                {/* Title and escape hint */}
                <div className="absolute bottom-6 flex flex-col items-center pointer-events-none">
                    <h3 className="text-white text-xl md:text-3xl font-heading tracking-widest uppercase mb-2 drop-shadow-lg">
                        {displayTitle}
                    </h3>
                    <div className="text-white/50 text-xs md:text-sm tracking-[0.3em] uppercase">
                        Click anywhere to close
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
