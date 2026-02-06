"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import styles from "./ParadiseSection.module.css";

export default function ParadiseSection() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

    return (
        <section ref={ref} className={styles.section}>
            <motion.div
                className={styles.imageWrapper}
                style={{ y }}
            >
                <div className={styles.overlay} />
                <img
                    src="/images/hero/slide-4.jpg"
                    alt="Phu Quoc City Life"
                    className={styles.bgImage}
                />
            </motion.div>

            <motion.div
                className={styles.content}
                style={{ opacity }}
            >
                <motion.p
                    className={styles.subtitle}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                >
                    WELCOME TO PARADISE
                </motion.p>

                <motion.h2
                    className={styles.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    viewport={{ once: true }}
                >
                    Discover the Pearl
                    <br />
                    of Vietnam
                </motion.h2>

                <motion.p
                    className={styles.description}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    viewport={{ once: true }}
                >
                    Experience pristine beaches, vibrant culture, and luxury resorts in Phu Quoc.
                    <br />
                    Your ultimate guide to an unforgettable island getaway.
                </motion.p>

                <motion.div
                    className={styles.buttons}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    viewport={{ once: true }}
                >
                    <Link href="/things-to-do" className={styles.btnPrimary}>
                        Explore Tours
                    </Link>
                    <Link href="/contact" className={styles.btnSecondary}>
                        Plan My Trip
                        <ArrowRight size={18} />
                    </Link>
                </motion.div>

                <motion.div
                    className={styles.scrollIndicator}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    animate={{ y: [0, 10, 0] }}
                    transition={{
                        opacity: { delay: 0.8 },
                        y: { repeat: Infinity, duration: 2, ease: "easeInOut" }
                    }}
                >
                    <div className={styles.mouse}>
                        <div className={styles.wheel} />
                    </div>
                </motion.div>
            </motion.div>
        </section>
    );
}
