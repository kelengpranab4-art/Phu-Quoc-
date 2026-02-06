"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Phone, Mail, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import styles from "./FloatingContact.module.css";

export default function FloatingContact() {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 2000);
        return () => clearTimeout(timer);
    }, []);

    const contactLinks = [
        {
            name: "WhatsApp",
            icon: <MessageCircle size={20} />,
            href: "https://wa.me/84900000000", // Placeholder number
            color: "#25D366",
            label: "Chat on WhatsApp"
        },
        {
            name: "Phone",
            icon: <Phone size={20} />,
            href: "tel:+84900000000",
            color: "#005C4D",
            label: "Call Us"
        },
        {
            name: "Email",
            icon: <Mail size={20} />,
            href: "mailto:info@phuquoctravel.com",
            color: "#D4AF37",
            label: "Email Us"
        }
    ];

    return (
        <div className={styles.container}>
            <AnimatePresence>
                {isVisible && (
                    <div className={styles.wrapper}>
                        <AnimatePresence>
                            {isOpen && (
                                <motion.div
                                    className={styles.menu}
                                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                                >
                                    <div className={styles.menuHeader}>
                                        <h3>How can we help?</h3>
                                        <p>Connect with our travel experts</p>
                                    </div>
                                    <div className={styles.links}>
                                        {contactLinks.map((link) => (
                                            <motion.a
                                                key={link.name}
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={styles.linkItem}
                                                whileHover={{ x: 5 }}
                                                onClick={() => setIsOpen(false)}
                                            >
                                                <div
                                                    className={styles.linkIcon}
                                                    style={{ backgroundColor: link.color }}
                                                >
                                                    {link.icon}
                                                </div>
                                                <span className={styles.linkLabel}>{link.label}</span>
                                            </motion.a>
                                        ))}
                                        <Link href="/support" className={styles.linkItem} onClick={() => setIsOpen(false)}>
                                            <div className={styles.linkIcon} style={{ backgroundColor: "#004D40" }}>
                                                <HelpCircle size={20} />
                                            </div>
                                            <span className={styles.linkLabel}>Visit Help Center</span>
                                        </Link>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.button
                            className={`${styles.mainButton} ${isOpen ? styles.active : ""}`}
                            onClick={() => setIsOpen(!isOpen)}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            aria-label="Contact Us"
                        >
                            <AnimatePresence mode="wait">
                                {isOpen ? (
                                    <motion.div
                                        key="close"
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <X size={28} />
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="contact"
                                        initial={{ rotate: 90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: -90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <MessageCircle size={28} />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                            {!isOpen && (
                                <span className={styles.badge}>Quick Help</span>
                            )}
                        </motion.button>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
