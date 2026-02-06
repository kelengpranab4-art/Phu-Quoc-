"use client";

import styles from "./DiscoveryGuide.module.css";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
    {
        id: 1,
        title: "Nature & Wilderness",
        category: "Explore",
        image: "/images/hero/slide-1.jpg", // Using existing hero images for now
        size: "cardLarge",
        href: "/things-to-do/nature"
    },
    {
        id: 2,
        title: "Local Culture",
        category: "Heritage",
        image: "/images/hero/slide-2.jpg",
        size: "cardLarge",
        href: "/culture"
    },
    {
        id: 3,
        title: "Pristine Beaches",
        category: "Relax",
        image: "/images/hero/slide-3.jpg",
        size: "cardMedium",
        href: "/beaches"
    },
    {
        id: 4,
        title: "Food & Dining",
        category: "Taste",
        image: "/images/hero/slide-4.jpg",
        size: "cardMedium",
        href: "/food"
    },
    {
        id: 5,
        title: "Nightlife",
        category: "Entertainment",
        image: "/images/hero/slide-1.jpg",
        size: "cardMedium",
        href: "/attractions"
    }
];

export default function DiscoveryGuide() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <motion.h2
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        Phu Quoc Discovery Guide
                    </motion.h2>
                    <motion.p
                        className={styles.subtitle}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        Uncover the secrets of the island, from untouched nature to vibrant local life.
                    </motion.p>
                </div>

                <div className={styles.grid}>
                    {categories.map((item, index) => (
                        <Link
                            href={item.href}
                            key={item.id}
                            className={`${styles.card} ${styles[item.size]}`}
                        >
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className={styles.cardBg}
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                            <div className={styles.overlay} />
                            <motion.div
                                className={styles.content}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <span className={styles.category}>{item.category}</span>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
