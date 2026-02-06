"use client";

import { motion } from "framer-motion";
import styles from "./LoadingSkeleton.module.css";

export default function LoadingSkeleton({ variant = "card" }) {
    if (variant === "card") {
        return (
            <div className={styles.cardSkeleton}>
                <div className={styles.imageShimmer} />
                <div className={styles.content}>
                    <div className={styles.titleShimmer} />
                    <div className={styles.textShimmer} />
                    <div className={styles.priceShimmer} />
                </div>
            </div>
        );
    }

    if (variant === "text") {
        return (
            <div className={styles.textSkeleton}>
                <div className={styles.lineShimmer} style={{ width: "80%" }} />
                <div className={styles.lineShimmer} style={{ width: "100%" }} />
                <div className={styles.lineShimmer} style={{ width: "60%" }} />
            </div>
        );
    }

    return null;
}
