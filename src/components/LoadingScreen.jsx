import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onComplete }) {
    const [phase, setPhase] = useState('reveal');

    useEffect(() => {
        // The text has 15 characters.
        // The last character starts at delay 0.3 + (14 * 0.1) = 1.7s
        // It takes 0.8s to animate -> finishes at 2.5s.
        // We wait approx 1 second -> ~3.5s total before we exit the screen.
        const screenTimer = setTimeout(() => {
            setPhase('exit');
            setTimeout(onComplete, 1200); // Wait for screen exit animation to finish (duration 1.2)
        }, 3500);

        return () => clearTimeout(screenTimer);
    }, [onComplete]);

    // Container for the whole black screen
    const screenVariants = {
        reveal: { y: 0 },
        exit: {
            y: '-100%',
            transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
        }
    };

    // Container for the text
    const textContainerVariants = {
        hidden: { opacity: 1 },
        reveal: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        }
    };

    const subtitleVariants = {
        hidden: { opacity: 0, y: 10 },
        reveal: {
            opacity: 0.6,
            y: 0,
            transition: { duration: 0.8, delay: 1.8, ease: "easeOut" } // wait for main text to mostly finish
        }
    };

    const letterVariants = {
        hidden: { opacity: 0, y: 50 },
        reveal: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.8, ease: "easeOut" }
        },
    };

    const text = "Jamie Jenkinson";

    return (
        <motion.div
            variants={screenVariants}
            initial="reveal"
            animate={phase}
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg text-brand-text overflow-hidden"
        >
            <motion.div
                variants={textContainerVariants}
                initial="hidden"
                animate="reveal" // Keep as reveal so the cascade from `exit` phase on parent doesn't reset it
                className="flex flex-col items-center p-4"
            >
                <div className="flex text-5xl md:text-8xl tracking-widest uppercase font-heading font-bold overflow-hidden mb-4">
                    {text.split('').map((char, index) => (
                        <motion.span
                            key={index}
                            variants={letterVariants}
                            className={char === " " ? "w-8" : "inline-block"}
                        >
                            {char}
                        </motion.span>
                    ))}
                </div>

                <motion.div
                    variants={subtitleVariants}
                    className="text-xl md:text-3xl tracking-[0.4em] uppercase font-primary font-light"
                >
                    Editor
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
