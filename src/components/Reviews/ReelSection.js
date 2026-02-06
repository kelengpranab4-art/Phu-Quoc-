"use client";

import { useState } from "react";
import styles from "./ReelSection.module.css";
import ReelCard from "./ReelCard";
import UploadModal from "./UploadModal";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

const reviews = [
    {
        id: 1,
        user: "Aryangkista",
        location: "Indian Tourist",
        comment: "Xin chao! Verified amazing experience in Sunset Town. Best trip ever!",
        media: "/images/hero/slide-4.jpg" // Using existing placeholders
    },
    {
        id: 2,
        user: "Thomas Balan",
        location: "Poland",
        comment: "The Vui Fest Bazaar was incredible. Nightlife here is unmatched.",
        media: "/images/hero/slide-1.jpg"
    },
    {
        id: 3,
        user: "Mr. Tu - Ms. Dung",
        location: "Hanoi",
        comment: "Beautiful family memories. The cable car ride was breathtaking.",
        media: "/images/hero/slide-2.jpg"
    },
    {
        id: 4,
        user: "Jessica Lee",
        location: "Singapore",
        comment: "Food tour was the highlight. Must try the fresh seafood!",
        media: "/images/hero/slide-3.jpg"
    },
    {
        id: 5,
        user: "Mike Ross",
        location: "USA",
        comment: "The pristine beaches are exactly as promised. Paradise found.",
        media: "/images/hero/slide-1.jpg"
    }
];

export default function ReelSection() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <section className={styles.section}>
            <UploadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            <div className="container">
                <div className={styles.header}>
                    <motion.h1
                        className={styles.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        Stories from Paradise
                    </motion.h1>
                    <p className={styles.subtitle}>
                        Real experiences from travelers who found their joy in Phu Quoc.
                    </p>
                </div>

                <div className={styles.carousel}>
                    {/* Add your own reel button for main user */}
                    <motion.div
                        className={`${styles.card} ${styles.addCard}`} // Reusing base card dimensions from ReelCard
                        style={{
                            width: '280px',
                            height: '500px',
                            borderRadius: '20px',
                            flexShrink: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer'
                        }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => setIsModalOpen(true)}
                    >
                        <div style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            background: '#FF5E14',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: '16px',
                            color: 'white'
                        }}>
                            <Plus size={32} />
                        </div>
                        <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>Share Your Story</h3>
                        <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Upload your memory</p>
                    </motion.div>

                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <ReelCard {...review} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
