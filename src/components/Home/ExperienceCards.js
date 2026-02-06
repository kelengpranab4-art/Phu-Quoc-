"use client";

import styles from "./ExperienceCards.module.css";
import { motion } from "framer-motion";
import { Compass, Palmtree, Waves, Landmark } from "lucide-react";

const experiences = [
    {
        title: "Nature & Wildlife",
        description: "Explore lush national parks, rare wildlife, and untouched landscapes.",
        icon: <Palmtree size={32} />,
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        color: "#2D5A27"
    },
    {
        title: "Luxury Retreats",
        description: "Indulge in world-class resorts, infinity pools, and pristine private beaches.",
        icon: <Waves size={32} />,
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        color: "#1E3A8A"
    },
    {
        title: "Authentic Culture",
        description: "Visit traditional fishing villages and vibrant local night markets.",
        icon: <Landmark size={32} />,
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        color: "#B45309"
    },
    {
        title: "Island Adventures",
        description: "Dive into crystal-clear waters or trek through the dense jungle trails.",
        icon: <Compass size={32} />,
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        color: "#BE123C"
    }
];

export default function ExperienceCards() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Unforgettable Experiences
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Phu Quoc offers a perfect blend of natural beauty, luxury, and authentic Vietnamese charm.
                    </motion.p>
                </div>

                <div className={styles.grid}>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.title}
                            className={styles.card}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                        >
                            <div className={styles.imageWrapper}>
                                <img src={exp.image} alt={exp.title} className={styles.image} />
                                <div className={styles.overlay} style={{ backgroundColor: exp.color + '88' }}></div>
                                <div className={styles.iconWrapper}>
                                    {exp.icon}
                                </div>
                            </div>
                            <div className={styles.content}>
                                <h3>{exp.title}</h3>
                                <p>{exp.description}</p>
                                <button className={styles.learnMore}>
                                    Learn More
                                    <span className={styles.arrow}>→</span>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
