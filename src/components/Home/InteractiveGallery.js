"use client";

import styles from "./InteractiveGallery.module.css";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const galleryImages = [
    {
        url: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        caption: "Luxury Living",
        location: "Khem Beach"
    },
    {
        url: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        caption: "Pristine Sands",
        location: "Sao Beach"
    },
    {
        url: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        caption: "Golden Hours",
        location: "Ham Ninh"
    },
    {
        url: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        caption: "Island Flavors",
        location: "Duong Dong"
    }
];

export default function InteractiveGallery() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className={styles.section}>
            <div className="container">
                <div className="section-header">
                    <h2>Island Gallery</h2>
                    <p>A glimpse into the soul of Phu Quoc through our lens.</p>
                </div>

                <div className={styles.galleryWrapper}>
                    <div className={styles.mainImageArea}>
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                className={styles.mainImage}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.05 }}
                                transition={{ duration: 0.5 }}
                            >
                                <img src={galleryImages[activeIndex].url} alt={galleryImages[activeIndex].caption} />
                                <div className={styles.imageInfo}>
                                    <h3>{galleryImages[activeIndex].caption}</h3>
                                    <p>{galleryImages[activeIndex].location}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className={styles.thumbnails}>
                        {galleryImages.map((img, index) => (
                            <motion.button
                                key={index}
                                className={`${styles.thumbnail} ${index === activeIndex ? styles.active : ""}`}
                                onClick={() => setActiveIndex(index)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <img src={img.url} alt={`Thumbnail ${index + 1}`} />
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
