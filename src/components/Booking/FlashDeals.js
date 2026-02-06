"use client";

import Link from "next/link";
import { Clock, Zap, ShieldCheck } from "lucide-react";
import styles from "./FlashDeals.module.css";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const deals = [
    {
        id: 1,
        title: "VinWonders Theme Park",
        originalPrice: 25.99,
        discountPrice: 18.99,
        discount: 27,
        image: "/images/hero/slide-2.jpg",
        badge: "FLASH SALE",
        timeLeft: "2h 45m",
        instantConfirmation: true,
        href: "/attractions/vinwonders"
    },
    {
        id: 2,
        title: "4 Island Speedboat Tour",
        originalPrice: 75.00,
        discountPrice: 60.45,
        discount: 19,
        image: "/images/hero/slide-1.jpg",
        badge: "BEST SELLER",
        timeLeft: "5h 12m",
        instantConfirmation: true,
        href: "/tours/island-hopping"
    },
    {
        id: 3,
        title: "Cable Car + Aquatopia",
        originalPrice: 45.00,
        discountPrice: 35.99,
        discount: 20,
        image: "/images/hero/slide-3.jpg",
        badge: "LIMITED OFFER",
        timeLeft: "1h 30m",
        instantConfirmation: true,
        href: "/attractions/cable-car"
    }
];

export default function FlashDeals() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div className={styles.titleRow}>
                        <Zap size={28} fill="#FFB800" color="#FFB800" />
                        <h2 className={styles.title}>Flash Deals</h2>
                    </div>
                    <p className={styles.subtitle}>Limited time offers - Book now and save!</p>
                </div>

                <div className={styles.dealsGrid}>
                    {deals.map((deal, index) => (
                        <motion.div
                            key={deal.id}
                            className={styles.dealCard}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                        >
                            <Link href={deal.href} className={styles.cardLink}>
                                <div className={styles.imageWrapper}>
                                    <img src={deal.image} alt={deal.title} className={styles.image} />
                                    <div className={styles.badges}>
                                        <span className={styles.dealBadge}>{deal.badge}</span>
                                        <span className={styles.discountBadge}>-{deal.discount}%</span>
                                    </div>
                                    {deal.instantConfirmation && (
                                        <div className={styles.instantBadge}>
                                            <ShieldCheck size={14} />
                                            <span>Instant Confirmation</span>
                                        </div>
                                    )}
                                </div>

                                <div className={styles.content}>
                                    <h3 className={styles.dealTitle}>{deal.title}</h3>

                                    <div className={styles.timeLeft}>
                                        <Clock size={14} />
                                        <span>Ends in {deal.timeLeft}</span>
                                    </div>

                                    <div className={styles.pricing}>
                                        <span className={styles.originalPrice}>US$ {deal.originalPrice.toFixed(2)}</span>
                                        <span className={styles.discountPrice}>US$ {deal.discountPrice.toFixed(2)}</span>
                                    </div>

                                    <button className={styles.bookBtn}>Book Now</button>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
