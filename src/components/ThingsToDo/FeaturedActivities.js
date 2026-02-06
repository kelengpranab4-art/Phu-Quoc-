"use client";

import { Star, ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import styles from "./FeaturedActivities.module.css";
import { motion } from "framer-motion";

const featuredActivities = [
    {
        id: "island-hopping",
        title: "Phu Quoc 4 Island Speedboat Tour",
        subtitle: "Cable Car & Aquatopia Water Park",
        category: "Nature • Adventure",
        rating: 4.8,
        reviews: 1240,
        image: "/images/hero/slide-1.jpg",
        bookings: "2k+ explored",
        href: "/things-to-do/island-hopping"
    },
    {
        id: "vinwonders",
        title: "VinWonders Theme Park",
        subtitle: "Entertainment for All Ages",
        category: "Theme Parks • Family",
        rating: 4.7,
        reviews: 4463,
        image: "/images/hero/slide-2.jpg",
        bookings: "50k+ visited",
        badge: "POPULAR",
        href: "/things-to-do/vinwonders"
    },
    {
        id: "night-market",
        title: "Duong Dong Night Market",
        subtitle: "A Culinary Journey",
        category: "Food • Culture",
        rating: 4.9,
        reviews: 3200,
        image: "/images/hero/slide-3.jpg",
        bookings: "100k+ visited",
        href: "/things-to-do/night-market"
    },
    {
        id: "cable-car",
        title: "Hon Thom Cable Car",
        subtitle: "World's Longest Sea Ride",
        category: "Sightseeing • Nature",
        rating: 4.8,
        reviews: 5600,
        image: "/images/hero/slide-4.jpg",
        bookings: "80k+ explored",
        href: "/things-to-do/cable-car"
    }
];

export default function FeaturedActivities() {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Travelers' Favorite Choices</h2>
                    <p className={styles.subtitle}>Most popular activities and experiences in Phu Quoc</p>
                </div>

                <div className={styles.carousel}>
                    {featuredActivities.map((activity, index) => (
                        <motion.div
                            key={activity.id}
                            className={styles.card}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                        >
                            <Link href={activity.href} className={styles.cardLink}>
                                <div className={styles.cardInner}>
                                    <div className={styles.imageWrapper}>
                                        <img
                                            src={activity.image}
                                            alt={activity.title}
                                            className={styles.image}
                                        />
                                        {activity.badge && (
                                            <span className={styles.badge}>{activity.badge}</span>
                                        )}
                                    </div>
                                    <div className={styles.content}>
                                        <p className={styles.category}>{activity.category}</p>
                                        <h3 className={styles.activityTitle}>{activity.title}</h3>
                                        <p className={styles.activitySubtitle}>{activity.subtitle}</p>

                                        <div className={styles.meta}>
                                            <div className={styles.rating}>
                                                <Star size={14} fill="#FFB800" color="#FFB800" />
                                                <span className={styles.ratingValue}>{activity.rating}</span>
                                                <span className={styles.reviews}>({activity.reviews} reviews)</span>
                                            </div>
                                        </div>

                                        <div className={styles.footer}>
                                            <span className={styles.bookings}>
                                                <CheckCircle2 size={12} /> {activity.bookings}
                                            </span>
                                            <div className={styles.readMore}>
                                                Explore Guide <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>

                <div className={styles.seeMore}>
                    <Link href="/things-to-do" className="btn btn-outline">
                        See All Activities
                    </Link>
                </div>
            </div>
        </section>
    );
}
