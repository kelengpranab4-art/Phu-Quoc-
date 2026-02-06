"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";

const RealMap = dynamic(() => import("./RealMap"), {
    ssr: false,
    loading: () => <div className={styles.mapLoading}>Loading Global Map...</div>
});
import { MapPin, Navigation, Star, TrendingUp, Clock } from "lucide-react";
import styles from "./InteractiveMap.module.css";

// Import markers from RealMap to keep them in sync
const mapMarkers = [
    {
        id: "duong-dong",
        name: "Duong Dong Town",
        type: "City",
        category: "Hub",
        description: "The vibrant heart of Phu Quoc. Home to the bustling night market and Dinh Cau Rock temple.",
        coords: [10.2111, 103.9601],
        color: "#e67e22",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.5,
        icon: "Home",
        bestTime: "Evening"
    },
    {
        id: "an-thoi",
        name: "An Thoi Port",
        type: "Port",
        category: "Transport",
        description: "The gateway to the southern archipelago. Take the world's longest cable car over turquoise waters.",
        coords: [10.0089, 104.0112],
        color: "#3498db",
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        rating: 4.8,
        icon: "Anchor",
        bestTime: "Morning"
    },
    {
        id: "sao-beach",
        name: "Bai Sao Beach",
        type: "Beach",
        category: "Relaxation",
        description: "Pristine white sands and swaying palms. Widely considered one of the most beautiful beaches in Asia.",
        coords: [10.0572, 104.0321],
        color: "#1abc9c",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.9,
        icon: "Palm",
        bestTime: "All Day"
    },
    {
        id: "vin-wonders",
        name: "VinWonders",
        type: "Theme Park",
        category: "Family",
        description: "A magical world of adventure. Vietnam's largest theme park featuring thrilling rides and fairy-tale castles.",
        coords: [10.3345, 103.8582],
        color: "#9b59b6",
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        rating: 4.7,
        icon: "Zap",
        bestTime: "Full Day"
    },
    {
        id: "ganh-dau",
        name: "Ganh Dau Cape",
        type: "Viewpoint",
        category: "Nature",
        description: "The peaceful northern tip. Offers stunning panoramic views of the Gulf of Thailand and Cambodia.",
        coords: [10.3662, 103.8501],
        color: "#27ae60",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.6,
        icon: "Trees",
        bestTime: "Sunset"
    },
    {
        id: "long-beach",
        name: "Long Beach",
        type: "Beach",
        category: "Sunset",
        description: "The most popular beach on the island. Stretches for miles along the west coast with stunning sunsets.",
        coords: [10.1789, 103.9485],
        color: "#f39c12",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.7,
        icon: "Palm",
        bestTime: "Sunset"
    },
    {
        id: "starfish-beach",
        name: "Starfish Beach",
        type: "Beach",
        category: "Nature",
        description: "Crystal clear shallow waters filled with red starfish. A unique natural wonder in the north.",
        coords: [10.3489, 103.8712],
        color: "#e74c3c",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.5,
        icon: "Star",
        bestTime: "Morning"
    },
    {
        id: "phu-quoc-prison",
        name: "Coconut Tree Prison",
        type: "Museum",
        category: "History",
        description: "A historical war prison museum with powerful exhibits about Vietnam's past.",
        coords: [10.0234, 104.0156],
        color: "#34495e",
        image: "/images/generated/phu_quoc_fishing_village_sunset_v2_1770123801311.png",
        rating: 4.3,
        icon: "History",
        bestTime: "Morning"
    },
    {
        id: "suoi-tranh",
        name: "Suoi Tranh Waterfall",
        type: "Waterfall",
        category: "Nature",
        description: "Beautiful jungle waterfall with natural swimming pools and hiking trails.",
        coords: [10.1567, 103.9923],
        color: "#2ecc71",
        image: "/images/generated/phu_quoc_beach_paradise_1770123747693.png",
        rating: 4.4,
        icon: "Trees",
        bestTime: "Afternoon"
    },
    {
        id: "phu-quoc-airport",
        name: "Phu Quoc Airport",
        type: "Airport",
        category: "Transport",
        description: "International airport connecting Phu Quoc to major cities across Asia.",
        coords: [10.1700, 103.9930],
        color: "#95a5a6",
        image: "/images/generated/phu_quoc_hero_luxury_resort_1770123726652.png",
        rating: 4.2,
        icon: "Plane",
        bestTime: "Any Time"
    },
    {
        id: "dinh-cau",
        name: "Dinh Cau Rock Temple",
        type: "Temple",
        category: "Culture",
        description: "Iconic lighthouse temple at the entrance of Duong Dong harbor. A local spiritual landmark.",
        coords: [10.2156, 103.9545],
        color: "#c0392b",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.6,
        icon: "Temple",
        bestTime: "Sunset"
    },
    {
        id: "pepper-farm",
        name: "Phu Quoc Pepper Farm",
        type: "Farm",
        category: "Culture",
        description: "Famous pepper plantations producing world-renowned Phu Quoc pepper. Tours available.",
        coords: [10.2456, 103.9789],
        color: "#16a085",
        image: "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
        rating: 4.4,
        icon: "Farm",
        bestTime: "Morning"
    }
];

export default function InteractiveMap() {
    const [activeMarker, setActiveMarker] = useState(null);
    const [hoveredMarkerId, setHoveredMarkerId] = useState(null);

    return (
        <section className={`section-padding ${styles.mapSection}`}>
            <div className="container">
                <div className={styles.header}>
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-gold"
                    >
                        Explore the Island
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Interactive Discovery Map
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                    >
                        Unlock the secrets of Phu Quoc. Navigate through our curated selection of must-visit destinations.
                    </motion.p>
                </div>

                <div className={styles.mapContainer}>
                    <div className={styles.realMapWrapper}>
                        <RealMap
                            activeMarker={activeMarker}
                            onMarkerClick={setActiveMarker}
                            hoveredMarkerId={hoveredMarkerId}
                        />
                    </div>

                    <AnimatePresence>
                        {activeMarker && (
                            <motion.div
                                className={styles.markerInfo}
                                initial={{ opacity: 0, x: -50, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            >
                                <div className={styles.infoImageContainer}>
                                    <img src={activeMarker.image} alt={activeMarker.name} className={styles.infoImage} />
                                    <div className={styles.imageOverlay}>
                                        <span className={styles.categoryBadge}>{activeMarker.category}</span>
                                        <div className={styles.ratingBadge}>
                                            <Star size={12} fill="white" stroke="white" />
                                            <span>{activeMarker.rating}</span>
                                        </div>
                                    </div>
                                    <button onClick={() => setActiveMarker(null)} className={styles.closeBtn}>×</button>
                                </div>
                                <div className={styles.infoContent}>
                                    <div className={styles.infoMeta}>
                                        <span className={styles.type} style={{ color: activeMarker.color }}>
                                            {activeMarker.type}
                                        </span>
                                        <div className={styles.bestTime}>
                                            <Clock size={12} />
                                            <span>Best at: {activeMarker.bestTime}</span>
                                        </div>
                                    </div>
                                    <h3>{activeMarker.name}</h3>
                                    <p>{activeMarker.description}</p>
                                    <div className={styles.infoFooter}>
                                        <button className={styles.guideBtn}>
                                            <Navigation size={14} /> Get Directions
                                        </button>
                                        <button className={styles.secondaryBtn}>
                                            Learn More
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div className={styles.legend}>
                        <h4 className={styles.legendTitle}>Discover Places</h4>
                        <div className={styles.legendList}>
                            {mapMarkers.map(m => (
                                <div
                                    key={m.id}
                                    className={`${styles.legendItem} ${activeMarker?.id === m.id ? styles.activeLegend : ""} ${hoveredMarkerId === m.id ? styles.hoveredLegend : ""}`}
                                    onClick={() => setActiveMarker(activeMarker?.id === m.id ? null : m)}
                                    onMouseEnter={() => setHoveredMarkerId(m.id)}
                                    onMouseLeave={() => setHoveredMarkerId(null)}
                                >
                                    <div className={styles.dot} style={{ backgroundColor: m.color }}>
                                        {hoveredMarkerId === m.id && <motion.div layoutId="hoverDot" className={styles.dotPulse} style={{ backgroundColor: m.color }} />}
                                    </div>
                                    <div className={styles.legendText}>
                                        <span className={styles.legendName}>{m.name}</span>
                                        <span className={styles.legendType}>{m.type}</span>
                                    </div>
                                    <div className={styles.legendAction}>
                                        <Navigation size={12} className={styles.navIcon} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
