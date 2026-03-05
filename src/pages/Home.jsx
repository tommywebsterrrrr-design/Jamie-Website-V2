import { useState } from 'react';
import LoadingScreen from '../components/LoadingScreen';
import Navigation from '../components/Navigation';
import VideoSlider from '../components/VideoSlider';

export default function Home() {
    const [loadingComplete, setLoadingComplete] = useState(false);

    return (
        <main className="relative w-full h-screen bg-brand-bg overflow-hidden">
            {!loadingComplete && (
                <LoadingScreen onComplete={() => setLoadingComplete(true)} />
            )}

            <Navigation />

            <div className={`transition-opacity duration-1000 ${loadingComplete ? 'opacity-100' : 'opacity-0'}`}>
                <VideoSlider />
            </div>
        </main>
    );
}
