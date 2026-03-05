import { useState, useRef, useEffect } from 'react';
import { projects } from '../data/projects';
import VideoModal from './VideoModal';

export default function VideoSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [activeVideo, setActiveVideo] = useState(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(entry.target.dataset.index);
                        setActiveIndex(index);
                    }
                });
            },
            { threshold: 0.5 }
        );

        const elements = document.querySelectorAll('.snap-center');
        elements.forEach((el) => observer.observe(el));

        return () => elements.forEach((el) => observer.unobserve(el));
    }, []);

    return (
        <>
            <div
                ref={containerRef}
                className="h-screen w-full overflow-y-scroll snap-y snap-mandatory bg-brand-bg relative"
            >
                {/* Central Focus Frame */}
                <div className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center">
                    <div className="w-[80vw] h-[60vh] md:w-[60vw] md:h-[50vh] border border-brand-text/20 rounded-[3px]"></div>
                </div>

                {projects.map((project, index) => {
                    const isActive = index === activeIndex;

                    return (
                        <div
                            key={project.id}
                            data-index={index}
                            className="video-slide h-screen w-full snap-center relative flex items-center justify-center overflow-hidden"
                        >
                            {/* Background Video */}
                            <video
                                src={project.webm}
                                poster={project.poster}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isActive ? 'opacity-100' : 'opacity-40'}`}
                            />

                            {/* Dark overlay specifically matching letterbox style and darkening */}
                            <div className="absolute inset-0 bg-brand-bg/40 mix-blend-multiply transition-opacity duration-1000" />

                            {/* Permanent cinematic gradient layer to mimic the hard letterbox behind text */}
                            <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg opacity-90 pointer-events-none" />

                            {/* Content Container */}
                            <div className="relative z-20 w-full max-w-[80vw] md:max-w-[60vw] flex justify-between items-end h-[60vh] md:h-[50vh] pb-4">
                                <div className="flex flex-col">
                                    <span className="text-[10px] md:text-sm tracking-widest text-brand-text/70 mb-2 uppercase">
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <h2 className="text-3xl md:text-6xl font-heading text-brand-text max-w-lg leading-tight drop-shadow-lg">
                                        {project.title}
                                    </h2>
                                </div>

                                <div className="flex flex-col items-end text-right">
                                    <span className="text-[10px] md:text-sm tracking-widest text-brand-text/70 uppercase mb-4">
                                        {project.client}
                                    </span>
                                    <button
                                        onClick={() => setActiveVideo(project)}
                                        className="px-6 py-3 border border-brand-text text-brand-text bg-brand-bg/30 backdrop-blur-sm rounded-[3px] hover:bg-brand-text hover:text-brand-bg transition-colors duration-300 uppercase tracking-wider text-[12px] md:text-[14px] cursor-pointer"
                                    >
                                        Watch Full
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* The New "Scroll to About" Ending slide */}
                <div data-index={projects.length} className="about-slide h-screen w-full snap-center relative flex md:flex-row flex-col bg-brand-bg text-brand-text overflow-hidden">
                    <div className="w-full md:w-1/2 h-[50vh] md:h-screen relative flex items-center justify-center bg-black border-b md:border-b-0 md:border-r border-brand-text/10">
                        <img src="/Jamie-Photo.JPG" alt="Jamie Jenkinson" className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-luminosity grayscale" />
                        <div className="absolute inset-0 bg-brand-bg/20" />
                        <h1 className="relative z-10 text-6xl md:text-9xl font-heading text-brand-text uppercase tracking-tighter text-center leading-[0.8] drop-shadow-2xl">
                            Jamie<br />Jenkinson
                        </h1>
                    </div>
                    <div className="w-full md:w-1/2 min-h-[50vh] md:h-screen p-8 md:p-16 lg:p-32 flex flex-col justify-center overflow-y-auto z-20">
                        <h2 className="text-xl md:text-2xl font-heading uppercase tracking-widest mb-10 border-b border-brand-text/10 pb-4">About Me</h2>
                        <div className="text-[14px] leading-relaxed space-y-6 max-w-xl font-primary opacity-90">
                            <p>
                                An editor and creative visionary focused on producing highly compressed but high-quality narratives.
                                With a deep understanding of pacing and rhythm, my work is tailored to create high-impact, cinematic experiences for brands and directors alike.
                            </p>
                            <p>
                                Operating at the intersection of brutalist minimalism and luxurious storytelling, the focus is always on letting the work speak for itself through raw, authentic cuts and deliberate sound design.
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            <VideoModal
                isOpen={!!activeVideo}
                onClose={() => setActiveVideo(null)}
                project={activeVideo}
            />
        </>
    );
}
