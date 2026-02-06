"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Plane,
    ShieldAlert,
    MapPin,
    CreditCard,
    ChevronRight,
    MessageSquare,
    Phone,
    Globe,
    Clock,
    HelpCircle
} from "lucide-react";
import styles from "./HelpCenter.module.css";

const categories = [
    {
        id: "planning",
        title: "Planning & Logistics",
        icon: Plane,
        color: "#0088cc",
        description: "Flights, airports, and arrival info."
    },
    {
        id: "money",
        title: "Money & Payments",
        icon: CreditCard,
        color: "#27ae60",
        description: "Currency exchange and ATMs."
    },
    {
        id: "local",
        title: "Local Life",
        icon: MapPin,
        color: "#d35400",
        description: "Transport, culture, and etiquette."
    },
    {
        id: "emergency",
        title: "Safety & Emergency",
        icon: ShieldAlert,
        color: "#c0392b",
        description: "Hospitals, police, and travel insurance."
    }
];

const faqs = [
    {
        id: 1,
        category: "planning",
        question: "Do I need a visa for Phu Quoc?",
        answer: "Phu Quoc offers a 30-day visa exemption for all foreign tourists, provided you fly directly to the island or transit through a domestic airport exclusively for Phu Quoc."
    },
    {
        id: 2,
        category: "planning",
        question: "When is the best time to visit?",
        answer: "The dry season (November to April) is ideal. The sea is calm, and the sky is clear, making it perfect for snorkeling and beaches."
    },
    {
        id: 3,
        category: "local",
        question: "How do I get around the island?",
        answer: "Motorbike rentals are most popular (approx $5-8/day). Grab is widely available in Duong Dong, and many resorts offer shuttle services."
    },
    {
        id: 4,
        category: "money",
        question: "Is cash or card better?",
        answer: "While major resorts and restaurants accept cards, the night market and local stalls are cash-only. Always keep some VND on hand for smaller purchases."
    },
    {
        id: 5,
        category: "emergency",
        question: "Are there good hospitals on the island?",
        answer: "Yes, Vinmec International Hospital is a world-class facility located in the north. For minor issues, there are several clinics in Duong Dong town."
    },
    {
        id: 6,
        category: "local",
        question: "Is the tap water safe to drink?",
        answer: "No, we recommend drinking bottled or filtered water. Most hotels provide free bottled water daily."
    }
];

export default function HelpCenter() {
    const [searchQuery, setSearchQuery] = useState("");
    const [activeCategory, setActiveCategory] = useState(null);
    const [expandedFaq, setExpandedFaq] = useState(null);

    const filteredFaqs = useMemo(() => {
        return faqs.filter(faq => {
            const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = activeCategory ? faq.category === activeCategory : true;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, activeCategory]);

    return (
        <div className={styles.wrapper}>
            {/* Search Hero */}
            <section className={styles.hero}>
                <motion.div
                    className={styles.heroContent}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className={styles.title}>How can we help you?</h1>
                    <div className={styles.searchContainer}>
                        <Search className={styles.searchIcon} size={24} />
                        <input
                            type="text"
                            placeholder="Search for visa, transport, hospitals..."
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                        {searchQuery && (
                            <button
                                className={styles.clearBtn}
                                onClick={() => setSearchQuery("")}
                            >
                                Clear
                            </button>
                        )}
                    </div>
                    <div className={styles.quickTags}>
                        <span>Popular:</span>
                        <button onClick={() => setSearchQuery("Visa")}>Visa</button>
                        <button onClick={() => setSearchQuery("Grab")}>Grab</button>
                        <button onClick={() => setSearchQuery("Hospital")}>Hospital</button>
                    </div>
                </motion.div>
            </section>

            {/* Hub Layout */}
            <div className={`container ${styles.hubGrid}`}>
                {/* Main Content */}
                <div className={styles.mainCol}>
                    {/* Categories */}
                    {!searchQuery && (
                        <div className={styles.categoryGrid}>
                            {categories.map((cat) => {
                                const Icon = cat.icon;
                                return (
                                    <button
                                        key={cat.id}
                                        className={`${styles.catCard} ${activeCategory === cat.id ? styles.activeCat : ""}`}
                                        onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                                    >
                                        <div className={styles.catIcon} style={{ backgroundColor: cat.color + "15", color: cat.color }}>
                                            <Icon size={28} />
                                        </div>
                                        <h3 className={styles.catTitle}>{cat.title}</h3>
                                        <p className={styles.catDesc}>{cat.description}</p>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* FAQ List */}
                    <div className={styles.faqSection}>
                        <h2 className={styles.sectionTitle}>
                            {searchQuery ? `Search Results (${filteredFaqs.length})` :
                                activeCategory ? `${categories.find(c => c.id === activeCategory).title} FAQs` :
                                    "Frequently Asked Questions"}
                        </h2>

                        <div className={styles.faqList}>
                            <AnimatePresence mode="wait">
                                {filteredFaqs.length > 0 ? (
                                    filteredFaqs.map((faq) => (
                                        <motion.div
                                            key={faq.id}
                                            layout
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                            className={`${styles.faqItem} ${expandedFaq === faq.id ? styles.expanded : ""}`}
                                            onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                                        >
                                            <div className={styles.faqHeader}>
                                                <div className={styles.faqQuestion}>
                                                    <HelpCircle size={20} className={styles.helpIcon} />
                                                    <span>{faq.question}</span>
                                                </div>
                                                <ChevronRight className={styles.chevron} size={20} />
                                            </div>
                                            {expandedFaq === faq.id && (
                                                <motion.div
                                                    className={styles.faqAnswer}
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: "auto", opacity: 1 }}
                                                >
                                                    <p>{faq.answer}</p>
                                                </motion.div>
                                            )}
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className={styles.noResults}>
                                        <div className={styles.noResultsIcon}>?</div>
                                        <h3>No results found</h3>
                                        <p>Try searching for different keywords or contact our support.</p>
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Sidebar Hub */}
                <aside className={styles.sidebar}>
                    <div className={styles.sidebarCard}>
                        <h3 className={styles.sidebarTitle}>Emergency Contacts</h3>
                        <div className={styles.emergencyList}>
                            <div className={styles.emergencyItem}>
                                <div className={styles.emergencyIcon}><Phone size={18} /></div>
                                <div>
                                    <span>Police</span>
                                    <strong>113</strong>
                                </div>
                            </div>
                            <div className={styles.emergencyItem}>
                                <div className={styles.emergencyIcon}><Phone size={18} /></div>
                                <div>
                                    <span>Ambulance</span>
                                    <strong>115</strong>
                                </div>
                            </div>
                            <div className={styles.emergencyItem}>
                                <div className={styles.emergencyIcon}><Phone size={18} /></div>
                                <div>
                                    <span>Vinmec Hospital</span>
                                    <strong>0297 3985 588</strong>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.sidebarCard}>
                        <h3 className={styles.sidebarTitle}>Still need help?</h3>
                        <p className={styles.sidebarText}>Our local experts are available 24/7 to guide you.</p>
                        <button className={styles.chatBtn}>
                            <MessageSquare size={20} />
                            Start Live Chat
                        </button>
                    </div>

                    <div className={styles.sidebarCard}>
                        <h3 className={styles.sidebarTitle}>Essential Info</h3>
                        <ul className={styles.infoList}>
                            <li><Clock size={16} /> Time Zone: GMT+7</li>
                            <li><Globe size={16} /> Language: Vietnamese</li>
                            <li><CreditCard size={16} /> Currency: VND</li>
                        </ul>
                    </div>
                </aside>
            </div>
        </div>
    );
}
