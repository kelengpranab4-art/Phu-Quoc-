"use client";

import styles from "./EssentialInfo.module.css";
import Link from "next/link";
import { Car, Briefcase, FileText, BookOpen, ShieldCheck, RefreshCw } from "lucide-react";
import Image from "next/image";

const infoItems = [
    {
        id: 1,
        title: "Transportation & Car Rental",
        icon: <Car size={32} color="#0088cc" />, // Blue
        href: "/transport"
    },
    {
        id: 2,
        title: "Essential items to bring",
        icon: <Briefcase size={32} color="#d35400" />, // Orange/Brown
        href: "/essentials"
    },
    {
        id: 3,
        title: "Immigration Procedures",
        icon: <FileText size={32} color="#c0392b" />, // Red
        href: "/visa"
    },
    {
        id: 4,
        title: "Travel ebook",
        icon: <BookOpen size={32} color="#27ae60" />, // Green
        href: "/ebook"
    },
    {
        id: 5,
        title: "Security & Travel Support",
        icon: <ShieldCheck size={32} color="#2980b9" />, // Blue
        href: "/support"
    },
    {
        id: 6,
        title: "Currency exchange",
        icon: <RefreshCw size={32} color="#f39c12" />, // Yellow
        href: "/currency"
    }
];

export default function EssentialInfo() {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Tourism Support</h2>
                    {/* <p className={styles.subtitle}>Everything you need for a smooth trip</p> */}
                </div>

                <div className={styles.grid}>
                    {infoItems.map((item) => (
                        <Link href={item.href} key={item.id} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                {item.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{item.title}</h3>
                            <span className={styles.seeDetails}>See details</span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
