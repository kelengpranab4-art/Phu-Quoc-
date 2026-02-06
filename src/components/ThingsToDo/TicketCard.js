"use client";

import styles from "./TicketCard.module.css";
import { Clock, Check, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function TicketCard({
    title,
    image,
    price,
    originalPrice,
    duration,
    features = [],
    category,
    isHot = false
}) {
    const hasDiscount = originalPrice && originalPrice > price;

    return (
        <motion.div
            className={styles.card}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
        >
            <div className={styles.imageWrapper}>
                <img src={image} alt={title} className={styles.image} />
                {isHot && (
                    <span className={styles.hotBadge}>
                        <Zap size={12} /> Hot
                    </span>
                )}
                {category && (
                    <span className={styles.categoryBadge}>{category}</span>
                )}
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>

                {duration && (
                    <div className={styles.duration}>
                        <Clock size={14} />
                        <span>{duration}</span>
                    </div>
                )}

                <div className={styles.priceRow}>
                    <span className={styles.price}>Contact for Price</span>
                </div>

                {features.length > 0 && (
                    <ul className={styles.features}>
                        {features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className={styles.feature}>
                                <Check size={14} className={styles.checkIcon} />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    );
}
