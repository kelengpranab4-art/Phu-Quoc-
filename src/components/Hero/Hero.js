"use client";

import Link from "next/link";
import styles from "./Hero.module.css";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const heroImages = [
    '/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png',
    '/images/generated/phu_quoc_beach_paradise_1770123747693.png',
    '/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png',
    '/images/generated/phu_quoc_night_market_vibrant_1770123769656.png'
];

export default function Hero() {
    const ref = useRef(null);
    const [currentImage, setCurrentImage] = useState(0);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const scrollY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

    // Mouse Parallax Logic
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 30, stiffness: 100 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { innerWidth, innerHeight } = window;
            const x = e.clientX / innerWidth;
            const y = e.clientY / innerHeight;

            // Move opposite to mouse
            mouseX.set((x - 0.5) * -50);
            mouseY.set((y - 0.5) * -50);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    // Slideshow Interval
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className={styles.hero} ref={ref}>
            <motion.div
                style={{ y: scrollY, opacity }}
                className={styles.bgWrapper}
            >
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={currentImage}
                        className={styles.bgImage}
                        style={{ x: springX, y: springY }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    >
                        {/* We use an img tag or background-image div. 
                            Using background-image on the motion div matches previous CSS structure 
                            but we need to pass the url inline or via class logic. 
                            Inline style is easiest here for dynamic array. 
                        */}
                    </motion.div>
                </AnimatePresence>

                {/* 
                   Fix: The previous implementation used a CSS class defining the image. 
                   We need to override that with inline styles for the slideshow. 
                   However, motion.div style prop is already occupied by springX/Y.
                   We can combine them.
                */}
                <style jsx global>{`
                    .${styles.bgImage} {
                        background-image: url('${heroImages[currentImage]}') !important;
                    }
                `}</style>

                <div className={styles.overlay}></div>

            </motion.div>

            <div className={styles.heroContent}>
                <motion.div
                    className={styles.titleWrapper}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <motion.h5
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className={styles.subtitle}
                    >
                        Welcome to Paradise
                    </motion.h5>
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={styles.title}
                    >Discover the Pearl <br /> of Vietnam
                    </motion.h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className={styles.description}
                >
                    Experience pristine beaches, vibrant culture, and luxury resorts in Phu Quoc.
                    Your ultimate guide to an unforgettable island getaway.
                </motion.p>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className={styles.ctaGroup}
                >
                    <Link href="/tours" className="btn btn-primary">
                        Explore Tours
                    </Link>
                    <Link href="/contact" className={`btn ${styles.btnOutline}`}>
                        Plan My Trip <ArrowRight size={18} style={{ marginLeft: "8px" }} />
                    </Link>
                </motion.div>
            </div>

            <div className={styles.scrollIndicator}>
                <span>Scroll to Explore</span>
                <div className={styles.mouse}>
                    <div className={styles.wheel}></div>
                </div>
            </div>

            {/* Slide Indicators */}
            <div className={styles.indicators}>
                {heroImages.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentImage(index)}
                        className={`${styles.dot} ${currentImage === index ? styles.activeDot : ''}`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
