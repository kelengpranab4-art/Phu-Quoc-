"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin, Clock, Music, Wine, Sparkles, Users, Moon } from "lucide-react";
import Link from "next/link";
import HeroSub from "../../components/HeroSub/HeroSub";
import styles from "./page.module.css";

const venues = [
    {
        id: "sailing-club",
        name: "Phu Quoc Sailing Club",
        type: "Beach Bar & Restaurant",
        description: "The island's most iconic beachfront venue. Watch stunning sunsets while sipping cocktails with your feet in the sand. Live music and fire shows on weekends.",
        image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1000&auto=format&fit=crop",
        rating: 4.8,
        reviews: 1240,
        hours: "4PM - Late",
        location: "Long Beach",
        vibe: ["Sunset Views", "Live Music", "Cocktails"],
        featured: true
    },
    {
        id: "ink-360",
        name: "INK 360 Rooftop Bar",
        type: "Rooftop Lounge",
        description: "Perched atop InterContinental Phu Quoc, this stunning rooftop bar offers 360-degree views of the coastline. Premium cocktails and a sophisticated atmosphere.",
        image: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=1000&auto=format&fit=crop",
        rating: 4.9,
        reviews: 890,
        hours: "5PM - 1AM",
        location: "Long Beach",
        vibe: ["Luxury", "Panoramic Views", "Signature Cocktails"],
        featured: true
    },
    {
        id: "ocean-beach-club",
        name: "Ocean Beach Club",
        type: "Beach Club",
        description: "Trendy beach club with international DJs, pool parties, and a vibrant young crowd. The place to be for electronic music lovers.",
        image: "https://images.unsplash.com/photo-1571204829887-3b8d69e4094d?q=80&w=1000&auto=format&fit=crop",
        rating: 4.6,
        reviews: 560,
        hours: "10AM - 2AM",
        location: "Ong Lang Beach",
        vibe: ["Pool Party", "DJ Sets", "Young Crowd"],
        featured: true
    },
    {
        id: "rory-bar",
        name: "Rory's Beach Bar",
        type: "Casual Beach Bar",
        description: "Laid-back beach bar with cheap drinks, hammocks, and a friendly backpacker atmosphere. Great for meeting fellow travelers.",
        image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1000&auto=format&fit=crop",
        rating: 4.5,
        reviews: 340,
        hours: "3PM - Late",
        location: "Long Beach",
        vibe: ["Budget-Friendly", "Backpacker", "Chill Vibes"]
    },
    {
        id: "temple-club",
        name: "Temple Club Phu Quoc",
        type: "Nightclub",
        description: "The island's premier nightclub featuring international and local DJs. Dance floor, VIP tables, and themed party nights.",
        image: "https://images.unsplash.com/photo-1545128485-c400e7702796?q=80&w=1000&auto=format&fit=crop",
        rating: 4.4,
        reviews: 420,
        hours: "9PM - 4AM",
        location: "Duong Dong",
        vibe: ["Dancing", "Late Night", "VIP Experience"]
    },
    {
        id: "coco-bar",
        name: "Coco Bar",
        type: "Live Music Venue",
        description: "Intimate venue showcasing local Vietnamese musicians and acoustic performances. Traditional and modern fusion music in a cozy setting.",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=1000&auto=format&fit=crop",
        rating: 4.7,
        reviews: 280,
        hours: "6PM - Midnight",
        location: "Duong Dong",
        vibe: ["Live Music", "Intimate", "Local Culture"]
    }
];

const tips = [
    {
        icon: Moon,
        title: "Best Time",
        description: "Nightlife peaks from 9PM onwards. Sunset drinks start around 5PM at beach bars."
    },
    {
        icon: MapPin,
        title: "Main Areas",
        description: "Long Beach has the most venues. Duong Dong town center for local nightlife."
    },
    {
        icon: Wine,
        title: "Drinks",
        description: "Local beers are cheap (~$1). Cocktails range from $5-15 depending on venue."
    },
    {
        icon: Users,
        title: "Dress Code",
        description: "Casual beach attire works most places. Upscale venues prefer smart casual."
    }
];

export default function NightlifePage() {
    const [activeFilter, setActiveFilter] = useState("all");

    const filteredVenues = activeFilter === "all"
        ? venues
        : venues.filter(v => v.type.toLowerCase().includes(activeFilter));

    const featuredVenues = venues.filter(v => v.featured);

    return (
        <main className={styles.page}>
            <HeroSub
                title="Phu Quoc After Dark"
                subtitle="Discover the Island's Vibrant Nightlife"
                image="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2560&auto=format&fit=crop"
            />

            {/* Featured Section */}
            <section className={styles.featured}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>Featured Hotspots</h2>
                        <p>The best places to experience Phu Quoc's nightlife</p>
                    </div>

                    <div className={styles.featuredGrid}>
                        {featuredVenues.map((venue, index) => (
                            <motion.div
                                key={venue.id}
                                className={styles.featuredCard}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div
                                    className={styles.featuredImage}
                                    style={{ backgroundImage: `url(${venue.image})` }}
                                >
                                    <div className={styles.overlay}>
                                        <span className={styles.venueType}>{venue.type}</span>
                                    </div>
                                </div>
                                <div className={styles.featuredContent}>
                                    <h3>{venue.name}</h3>
                                    <p>{venue.description}</p>
                                    <div className={styles.venueMeta}>
                                        <span className={styles.rating}>
                                            <Star size={14} fill="#FFB800" color="#FFB800" />
                                            {venue.rating} ({venue.reviews})
                                        </span>
                                        <span className={styles.hours}>
                                            <Clock size={14} /> {venue.hours}
                                        </span>
                                    </div>
                                    <div className={styles.vibes}>
                                        {venue.vibe.map((v, i) => (
                                            <span key={i} className={styles.vibeTag}>{v}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tips Section */}
            <section className={styles.tips}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>Nightlife Guide</h2>
                        <p>Essential tips for a great night out</p>
                    </div>

                    <div className={styles.tipsGrid}>
                        {tips.map((tip, index) => (
                            <motion.div
                                key={index}
                                className={styles.tipCard}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className={styles.tipIcon}>
                                    <tip.icon size={28} />
                                </div>
                                <h3>{tip.title}</h3>
                                <p>{tip.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* All Venues */}
            <section className={styles.allVenues}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>All Nightlife Venues</h2>
                        <p>Explore the full range of evening entertainment</p>
                    </div>

                    <div className={styles.filters}>
                        {["all", "beach", "rooftop", "club", "music"].map(filter => (
                            <button
                                key={filter}
                                className={`${styles.filterBtn} ${activeFilter === filter ? styles.active : ""}`}
                                onClick={() => setActiveFilter(filter)}
                            >
                                {filter.charAt(0).toUpperCase() + filter.slice(1)}
                            </button>
                        ))}
                    </div>

                    <div className={styles.venueGrid}>
                        {filteredVenues.map((venue, index) => (
                            <motion.div
                                key={venue.id}
                                className={styles.venueCard}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8 }}
                            >
                                <div
                                    className={styles.venueImage}
                                    style={{ backgroundImage: `url(${venue.image})` }}
                                />
                                <div className={styles.venueContent}>
                                    <span className={styles.typeTag}>{venue.type}</span>
                                    <h3>{venue.name}</h3>
                                    <div className={styles.venueInfo}>
                                        <span><MapPin size={14} /> {venue.location}</span>
                                        <span><Clock size={14} /> {venue.hours}</span>
                                    </div>
                                    <div className={styles.venueRating}>
                                        <Star size={14} fill="#FFB800" color="#FFB800" />
                                        <span>{venue.rating}</span>
                                        <span className={styles.reviewCount}>({venue.reviews} reviews)</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className={styles.cta}>
                <div className="container">
                    <motion.div
                        className={styles.ctaContent}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Sparkles size={48} className={styles.ctaIcon} />
                        <h2>Ready to Experience Phu Quoc After Dark?</h2>
                        <p>From sunset cocktails to late-night dancing, the island comes alive when the sun goes down.</p>
                        <Link href="/things-to-do" className="btn btn-primary">
                            Explore More Activities
                        </Link>
                    </motion.div>
                </div>
            </section>
        </main>
    );
}
