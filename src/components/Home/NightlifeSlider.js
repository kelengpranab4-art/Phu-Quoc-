"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./NightlifeSlider.module.css";

const nightlifeImages = [
    // Vietnamese nightlife and city life images
    "https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1920&q=80", // Vietnam night market
    "https://images.unsplash.com/photo-1528127269322-539801943592?w=1920&q=80", // Phu Quoc beach resort
    "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1920&q=80", // Vietnam street life
    "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=1920&q=80", // Vietnam city night
    "https://images.unsplash.com/photo-1540611025311-01df3cef54b5?w=1920&q=80", // Asian night market
    "https://images.unsplash.com/photo-1528127269322-539801943592?w=1920&q=80", // Tropical resort
];

export default function NightlifeSlider() {
    const ref = useRef(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

    // Auto-slide effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % nightlifeImages.length);
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <section ref={ref} className={styles.section}>
            <motion.div
                className={styles.sliderWrapper}
                style={{ y }}
            >
                <div className={styles.overlay} />

                {/* Image slider */}
                <div className={styles.imageTrack}>
                    {nightlifeImages.map((image, index) => (
                        <motion.div
                            key={index}
                            className={styles.imageSlide}
                            initial={{ opacity: 0 }}
                            animate={{
                                opacity: index === currentIndex ? 1 : 0,
                                scale: index === currentIndex ? 1 : 1.1
                            }}
                            transition={{ duration: 1.5, ease: "easeInOut" }}
                        >
                            <img
                                src={image}
                                alt={`Phu Quoc Nightlife ${index + 1}`}
                                className={styles.image}
                            />
                        </motion.div>
                    ))}
                </div>

                {/* Content overlay */}
                <div className={styles.contentOverlay}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className={styles.content}
                    >
                        <h2 className={styles.title}>Experience Phu Quoc After Dark</h2>
                        <p className={styles.subtitle}>Beach bars, rooftop lounges & vibrant nightlife</p>
                        <Link href="/nightlife" className={styles.ctaButton}>
                            Explore Nightlife <ArrowRight size={18} />
                        </Link>
                    </motion.div>
                </div>

                {/* Navigation dots */}
                <div className={styles.dots}>
                    {nightlifeImages.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                            onClick={() => setCurrentIndex(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </motion.div>
        </section>
    );
}

