"use client";

import styles from "./ActivityCard.module.css";
import { Clock, Check, Zap, Star, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ActivityCard({
    title,
    image,
    price,
    originalPrice,
    duration,
    features = [],
    category,
    rating = 4.8,
    reviewCount = 120,
    isHot = false,
    href,
    hidePrice = false
}) {
    const hasPrice = price > 0 && !hidePrice;
    const hasDiscount = hasPrice && originalPrice && originalPrice > price;
    const discountPercentage = hasDiscount ? Math.round((1 - price / originalPrice) * 100) : 0;

    return (
        <Link href={href || "#"} className={styles.cardLink}>
            <motion.div
                className={styles.card}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
            >
                <div className={styles.imageContainer}>
                    <motion.img
                        src={image}
                        alt={title}
                        className={styles.image}
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                    />
                    <div className={styles.overlay} />
                    <div className={styles.badges}>
                        {category && <span className={`${styles.badge} ${styles.categoryBadge}`}>{category}</span>}
                        {isHot && (
                            <span className={`${styles.badge} ${styles.hotBadge}`}>
                                <Zap size={12} fill="white" /> Hot
                            </span>
                        )}
                    </div>
                </div>

                <div className={styles.content}>
                    <div className={styles.header}>
                        <h3 className={styles.title}>{title}</h3>
                        <div className={styles.meta}>
                            <div className={styles.rating}>
                                <Star size={14} className={styles.starIcon} />
                                <span>{rating}</span>
                                <span className={styles.reviewCount}>({reviewCount})</span>
                            </div>
                            {duration && (
                                <div className={styles.duration}>
                                    <Clock size={14} />
                                    <span>{duration}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {features.length > 0 && (
                        <ul className={styles.features}>
                            {features.slice(0, 2).map((feature, idx) => (
                                <li key={idx} className={styles.feature}>
                                    <Check size={14} className={styles.checkIcon} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    )}

                    <div className={styles.footer}>
                        <div className={styles.priceSection}>
                            <span className={styles.priceLabel}>Experience</span>
                            <div className={styles.contactPrice}>
                                Contact for Price
                            </div>
                        </div>
                        <div className={styles.explore}>
                            Explore <ArrowRight size={16} />
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
