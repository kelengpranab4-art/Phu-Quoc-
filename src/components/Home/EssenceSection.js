"use client";

import styles from "./EssenceSection.module.css";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function EssenceSection() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 150]);
    const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

    return (
        <section className={styles.section} ref={containerRef}>
            <div className="container">
                <div className={styles.layout}>
                    <motion.div className={styles.textContent} style={{ opacity }}>
                        <h4 className={styles.preTitle}>Ancient Wisdom</h4>
                        <h2 className={styles.title}>The Pearl of the Gulf of Thailand</h2>
                        <p className={styles.description}>
                            Phu Quoc isn't just an island; it's a world of its own. Once a quiet fishing community,
                            it has blossomed into a premier destination while keeping its soul intact.
                            From the legendary pepper farms to the secret waterfalls hidden deep in the national park,
                            every corner tells a story of harmony between man and nature.
                        </p>
                        <div className={styles.stats}>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>28</span>
                                <span className={styles.statLabel}>Islands in the Archipelago</span>
                            </div>
                            <div className={styles.statItem}>
                                <span className={styles.statNumber}>50%</span>
                                <span className={styles.statLabel}>Protected National Park</span>
                            </div>
                        </div>
                    </motion.div>

                    <div className={styles.imageGrid}>
                        <motion.div className={styles.imageBox} style={{ y: y1 }}>
                            <img src="/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png" alt="Fishing Village" />
                        </motion.div>
                        <motion.div className={styles.imageBox} style={{ y: y2 }}>
                            <img src="/images/generated/phu_quoc_night_market_vibrant_1770123769656.png" alt="Night Market" />
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
