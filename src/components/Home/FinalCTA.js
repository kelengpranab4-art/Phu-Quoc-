"use client";

import styles from "./FinalCTA.module.css";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FinalCTA() {
    return (
        <section className={styles.section}>
            <div className={styles.bgOverlay}></div>
            <div className="container">
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h4 className={styles.preTitle}>Your Journey Begins Here</h4>
                    <h2 className={styles.title}>Ready to Experience <br /> Paradise?</h2>
                    <p className={styles.description}>
                        Join thousands of travelers who have discovered the magic of Phu Quoc.
                        Whether you're looking for adventure or absolute tranquility, we're here to make it happen.
                    </p>
                    <div className={styles.ctaGroup}>
                        <Link href="/tours" className="btn btn-primary">
                            Explore Packages
                        </Link>
                        <Link href="/contact" className={styles.secondaryBtn}>
                            Contact an Expert <ArrowRight size={18} />
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
