"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    X,
    ChevronRight,
    HelpCircle,
    Phone,
    ExternalLink
} from "lucide-react";
import Link from "next/link";
import styles from "./HelpCenterPanel.module.css";

const faqs = [
    {
        id: 1,
        question: "Do I need a visa for Phu Quoc?",
        answer: "Phu Quoc offers a 30-day visa exemption for all foreign tourists flying directly to the island."
    },
    {
        id: 2,
        question: "Best time to visit?",
        answer: "The dry season from November to April is perfect for beaches and snorkeling."
    },
    {
        id: 3,
        question: "How to get around?",
        answer: "Motorbike rentals ($5-8/day) and Grab are the most popular ways to explore."
    },
    {
        id: 4,
        question: "Emergency hospitals?",
        answer: "Vinmec International Hospital in the north provides world-class care."
    }
];

export default function HelpCenterPanel({ isOpen, onClose }) {
    const [searchQuery, setSearchQuery] = useState("");
    const [expandedFaq, setExpandedFaq] = useState(null);

    const filteredFaqs = useMemo(() => {
        return faqs.filter(faq =>
            faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        className="fixed inset-0 z-[9998] bg-black/20 backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />

                    {/* Sliding Panel */}
                    <motion.div
                        className={styles.panelWrapper}
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    >
                        <div className={styles.panelHeader}>
                            <div className={styles.headerContent}>
                                <h2>Concierge Help</h2>
                                <p>Instant answers for your trip</p>
                            </div>
                            <button className={styles.closeBtn} onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <div className={styles.panelBody}>
                            {/* Search */}
                            <div className={styles.searchBox}>
                                <Search className={styles.searchIcon} size={18} />
                                <input
                                    type="text"
                                    placeholder="Search for visa, hospitals..."
                                    className={styles.searchInput}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>

                            {/* FAQs */}
                            <div className={styles.faqSection}>
                                <span className={styles.sectionTitle}>Frequently Asked</span>
                                <div className={styles.faqList}>
                                    {filteredFaqs.map((faq) => (
                                        <div
                                            key={faq.id}
                                            className={`${styles.faqItem} ${expandedFaq === faq.id ? styles.expanded : ""}`}
                                            onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                                        >
                                            <div className={styles.faqHeader}>
                                                <span className={styles.faqQuestion}>{faq.question}</span>
                                                <ChevronRight className={styles.chevron} size={16} />
                                            </div>
                                            <AnimatePresence>
                                                {expandedFaq === faq.id && (
                                                    <motion.div
                                                        className={styles.faqAnswer}
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                    >
                                                        <p>{faq.answer}</p>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Emergency */}
                            <div className={styles.emergencySection}>
                                <span className={styles.sectionTitle}>Emergency Numbers</span>
                                <div className={styles.emergencyGrid}>
                                    <div className={styles.emergencyCard}>
                                        <span>Police</span>
                                        <strong>113</strong>
                                    </div>
                                    <div className={styles.emergencyCard}>
                                        <span>Ambulance</span>
                                        <strong>115</strong>
                                    </div>
                                </div>
                            </div>

                            {/* Full Center Link */}
                            <Link href="/support" className={styles.fullGuideLink} onClick={onClose}>
                                Full Travel Guide <ExternalLink size={16} />
                            </Link>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
