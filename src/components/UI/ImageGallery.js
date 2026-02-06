"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize } from "lucide-react";
import styles from "./ImageGallery.module.css";

export default function ImageGallery({ images, isOpen, onClose, initialIndex = 0 }) {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [zoom, setZoom] = useState(1);

    useEffect(() => {
        setCurrentIndex(initialIndex);
    }, [initialIndex, isOpen]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (!isOpen) return;
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isOpen, currentIndex]);

    const handlePrev = useCallback(() => {
        setZoom(1);
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, [images.length]);

    const handleNext = useCallback(() => {
        setZoom(1);
        setCurrentIndex((prev) => (prev + 1) % images.length);
    }, [images.length]);

    const toggleZoom = () => {
        setZoom(prev => prev === 1 ? 2 : 1);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                className={styles.overlay}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <div className={styles.controls}>
                    <div className={styles.counter}>
                        {currentIndex + 1} / {images.length}
                    </div>
                    <div className={styles.actions}>
                        <button onClick={toggleZoom} title="Toggle Zoom">
                            {zoom === 1 ? <ZoomIn size={20} /> : <ZoomOut size={20} />}
                        </button>
                        <button onClick={onClose} className={styles.closeBtn} title="Close">
                            <X size={24} />
                        </button>
                    </div>
                </div>

                <button className={`${styles.navBtn} ${styles.prev}`} onClick={handlePrev}>
                    <ChevronLeft size={32} />
                </button>

                <div className={styles.mainContent}>
                    <motion.div
                        key={currentIndex}
                        className={styles.imageContainer}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        <motion.img
                            src={images[currentIndex].url || images[currentIndex]}
                            alt={images[currentIndex].alt || "Gallery Image"}
                            style={{ scale: zoom }}
                            drag={zoom > 1}
                            dragConstraints={{ left: -200, right: 200, top: -200, bottom: 200 }}
                        />
                        {images[currentIndex].caption && (
                            <div className={styles.caption}>
                                {images[currentIndex].caption}
                            </div>
                        )}
                    </motion.div>
                </div>

                <button className={`${styles.navBtn} ${styles.next}`} onClick={handleNext}>
                    <ChevronRight size={32} />
                </button>

                <div className={styles.thumbnails}>
                    {images.map((img, idx) => (
                        <div
                            key={idx}
                            className={`${styles.thumb} ${idx === currentIndex ? styles.activeThumb : ""}`}
                            onClick={() => {
                                setZoom(1);
                                setCurrentIndex(idx);
                            }}
                        >
                            <img src={img.url || img} alt={`Thumbnail ${idx}`} />
                        </div>
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
