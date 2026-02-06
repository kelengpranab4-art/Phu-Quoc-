"use client";

import { useState, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import styles from "./Testimonials.module.css";
import { motion, AnimatePresence } from "framer-motion";

const mockTestimonials = [
    {
        id: 1,
        author: "Sarah Johnson",
        role: "Honeymooner",
        content: "Our honeymoon in Phu Quoc was dreamlike. The private tour organized by this team was the highlight – every detail was perfect, from the sunset dinner to the hidden island snorkeling.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 2,
        author: "David Chen",
        role: "Family Traveler",
        content: "Exploring the north of the island with our kids was seamless. The guides were patient, local knowledge was incredible, and we saw things we never would have found on our own.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
    },
    {
        id: 3,
        author: "Elena Rodriguez",
        role: "Solo Adventurer",
        content: "As a solo traveler, I wanted safety and authenticity. This guide service delivered both. I felt like I was exploring with a local friend rather than a tour company.",
        rating: 5,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop"
    }
];

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(true);

    useEffect(() => {
        if (!isAutoPlay) return;
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % mockTestimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [isAutoPlay]);

    const handlePrev = () => {
        setIsAutoPlay(false);
        setActiveIndex((prev) => (prev - 1 + mockTestimonials.length) % mockTestimonials.length);
    };

    const handleNext = () => {
        setIsAutoPlay(false);
        setActiveIndex((prev) => (prev + 1) % mockTestimonials.length);
    };

    return (
        <section className={`section-padding ${styles.testimonialsSection}`}>
            <div className="container">
                <div className={styles.header}>
                    <span className="text-gold" style={{ textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>Testimonials</span>
                    <h2 className={styles.title}>Guest Experiences</h2>
                </div>

                <div className={styles.sliderWrapper}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className={styles.testimonialCard}
                        >
                            <div className={styles.quoteIcon}>
                                <Quote size={40} className="text-gold" />
                            </div>

                            <p className={styles.content}>"{mockTestimonials[activeIndex].content}"</p>

                            <div className={styles.rating}>
                                {[...Array(mockTestimonials[activeIndex].rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="var(--gold-text)" color="var(--gold-text)" />
                                ))}
                            </div>

                            <div className={styles.authorInfo}>
                                <div className={styles.imageBox}>
                                    <img src={mockTestimonials[activeIndex].image} alt={mockTestimonials[activeIndex].author} />
                                </div>
                                <div className={styles.details}>
                                    <h4 className={styles.authorName}>{mockTestimonials[activeIndex].author}</h4>
                                    <span className={styles.authorRole}>{mockTestimonials[activeIndex].role}</span>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className={styles.controls}>
                        <button onClick={handlePrev} className={styles.controlBtn} aria-label="Previous">
                            <ChevronLeft size={24} />
                        </button>
                        <div className={styles.dots}>
                            {mockTestimonials.map((_, i) => (
                                <button
                                    key={i}
                                    className={`${styles.dot} ${i === activeIndex ? styles.activeDot : ""}`}
                                    onClick={() => {
                                        setIsAutoPlay(false);
                                        setActiveIndex(i);
                                    }}
                                />
                            ))}
                        </div>
                        <button onClick={handleNext} className={styles.controlBtn} aria-label="Next">
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
