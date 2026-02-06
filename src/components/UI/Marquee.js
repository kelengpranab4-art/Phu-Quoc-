"use client";
import styles from "./Marquee.module.css";
import { motion } from "framer-motion";

export default function Marquee() {
    const marqueeVariants = {
        animate: {
            x: [0, -1000],
            transition: {
                x: {
                    repeat: Infinity,
                    repeatType: "loop",
                    duration: 30,
                    ease: "linear",
                },
            },
        },
    };

    return (
        <div className={styles.marqueeContainer}>
            <motion.div
                className={styles.track}
                variants={marqueeVariants}
                animate="animate"
            >
                <span className={styles.text}>Your Gateway to Paradise • </span>
                <span className={styles.text}>Official Local Partners • </span>
                <span className={styles.text}>Best Price Guarantee • </span>
                <span className={styles.text}>24/7 Island Support • </span>
                <span className={styles.text}>Tailor-Made Itineraries • </span>
                <span className={styles.text}>Your Gateway to Paradise • </span>
                <span className={styles.text}>Official Local Partners • </span>
                <span className={styles.text}>Best Price Guarantee • </span>
                <span className={styles.text}>24/7 Island Support • </span>
                <span className={styles.text}>Tailor-Made Itineraries • </span>
            </motion.div>
        </div>
    );
}
