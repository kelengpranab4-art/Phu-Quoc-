"use client";

import styles from "./Destinations.module.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const destinations = [
    {
        id: 1,
        title: "Sunset Town",
        description: "A Mediterranean-inspired town offering breathtaking sunset views and romantic architecture.",
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        href: "/attractions/sunset-town"
    },
    {
        id: 2,
        title: "Hon Thom Island",
        description: "Experience the world's longest cable car over turquoise waters to a tropical paradise.",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        href: "/attractions/hon-thom"
    },
    {
        id: 3,
        title: "Bai Kem Beach",
        description: "Pristine white sands and crystal clear turquoise waters perfect for total relaxation.",
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        href: "/beaches/bai-kem"
    },
    {
        id: 4,
        title: "Island Nightlife",
        description: "Discover the vibrant pulse of Duong Dong with its famous night market and street food.",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        href: "/attractions/night-market"
    }
];

export default function Destinations() {
    const scrollRef = useRef(null);

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <div>
                        <motion.h2
                            className={styles.title}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            Fascinating Destinations
                        </motion.h2>
                        <motion.p
                            className={styles.subtitle}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                        >
                            Must-visit spots that define the beauty of Phu Quoc.
                        </motion.p>
                    </div>
                    <Link href="/attractions" className={styles.viewAll}>
                        View All Destinations <ArrowRight size={18} className={styles.arrow} />
                    </Link>
                </div>
            </div>

            <div className={styles.sliderWrapper} ref={scrollRef}>
                {destinations.map((item, index) => (
                    <Link href={item.href} key={item.id} className={styles.card}>
                        <div className={styles.imageWrapper}>
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className={styles.image}
                            />
                        </div>
                        <div className={styles.cardContent}>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <p className={styles.cardDesc}>{item.description}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
