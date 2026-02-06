"use client";

import { useState } from "react";
import { ShieldCheck, CreditCard, Headphones, Award, CheckCircle2 } from "lucide-react";
import styles from "./TrustBadges.module.css";
import { motion } from "framer-motion";
import Modal from "../UI/Modal";

const badges = [
    {
        icon: ShieldCheck,
        title: "Best Price Guarantee",
        description: "Find it cheaper? We'll refund the difference",
        details: (
            <div className={styles.modalBody}>
                <p>We are committed to providing you with the best value for your Phu Quoc experience. If you find the same tour or activity at a lower price elsewhere within 24 hours of booking, we will:</p>
                <ul className={styles.detailList}>
                    <li><CheckCircle2 size={18} className="text-gold" /> Refund 100% of the price difference</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> Offer an additional 5% discount on your next booking</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> Ensure you get the most premium service possible</li>
                </ul>
            </div>
        )
    },
    {
        icon: CreditCard,
        title: "Secure Payment",
        description: "Safe and encrypted transactions",
        details: (
            <div className={styles.modalBody}>
                <p>Your security is our top priority. We use world-class encryption and payment processing to ensure your data stays private:</p>
                <ul className={styles.detailList}>
                    <li><CheckCircle2 size={18} className="text-gold" /> PCI-DSS Level 1 compliant processing</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> 256-bit SSL encryption for all transactions</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> Support for all major credit cards and digital wallets</li>
                </ul>
            </div>
        )
    },
    {
        icon: Headphones,
        title: "24/7 Support",
        description: "We're here to help anytime",
        details: (
            <div className={styles.modalBody}>
                <p>Navigating a new island can raise questions. Our local experts are available around the clock to assist you:</p>
                <ul className={styles.detailList}>
                    <li><CheckCircle2 size={18} className="text-gold" /> Live chat available directly on our website</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> Phone support in English and Vietnamese</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> On-ground assistance for emergencies</li>
                </ul>
            </div>
        )
    },
    {
        icon: Award,
        title: "Instant Confirmation",
        description: "Get your tickets immediately",
        details: (
            <div className={styles.modalBody}>
                <p>No more waiting in lines or for email replies. Our direct integration with local operators ensures:</p>
                <ul className={styles.detailList}>
                    <li><CheckCircle2 size={18} className="text-gold" /> E-tickets sent to your email instantly</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> QR code entry for most major attractions</li>
                    <li><CheckCircle2 size={18} className="text-gold" /> 100% guaranteed availability once booked</li>
                </ul>
            </div>
        )
    }
];

export default function TrustBadges() {
    const [selectedBadge, setSelectedBadge] = useState(null);

    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.grid}>
                    {badges.map((badge, index) => {
                        const Icon = badge.icon;
                        return (
                            <motion.div
                                key={index}
                                className={styles.badge}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                onClick={() => setSelectedBadge(badge)}
                            >
                                <div className={styles.iconWrapper}>
                                    <Icon size={32} />
                                </div>
                                <h3 className={styles.badgeTitle}>{badge.title}</h3>
                                <p className={styles.badgeDesc}>{badge.description}</p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <Modal
                isOpen={!!selectedBadge}
                onClose={() => setSelectedBadge(null)}
                title={selectedBadge?.title}
            >
                {selectedBadge?.details}
            </Modal>
        </section>
    );
}
