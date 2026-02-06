import Link from "next/link";
import { Clock, Users, ArrowRight } from "lucide-react";
import ScrollReveal from "../UI/ScrollReveal";
import styles from "./TourPreview.module.css";

const tours = [
    {
        id: 1,
        title: "Romantic Honeymoon Escape",
        duration: "4 Days / 3 Nights",
        type: "Couple",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "/tours/honeymoon"
    },
    {
        id: 2,
        title: "Family Fun Adventure",
        duration: "5 Days / 4 Nights",
        type: "Family",
        image: "https://images.unsplash.com/photo-1571474004502-332308e90678?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "/tours/family"
    },
    {
        id: 3,
        title: "Island Hopping & Snorkeling",
        duration: "Full Day",
        type: "Group",
        image: "https://images.unsplash.com/photo-1621453989354-9e320d75a1d0?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "/tours/island-hopping"
    }
];

export default function TourPreview() {
    return (
        <section className="section-padding" style={{ background: "#F5F5F5" }}>
            <div className="container">
                <div className={styles.header}>
                    <h5 className={styles.subtitle}>Curated For You</h5>
                    <h2 className={styles.title}>Best Selling Tour Packages</h2>
                    <Link href="/tours" className={styles.viewAll}>
                        View All Packages <ArrowRight size={16} />
                    </Link>
                </div>

                <div className={styles.grid}>
                    {tours.map((tour, index) => (
                        <ScrollReveal key={tour.id} delay={index * 0.1} className={styles.cardWrapper}>
                            <div className={styles.card}>
                                <div className={styles.imageWrapper}>
                                    <div
                                        className={styles.image}
                                        style={{ backgroundImage: `url(${tour.image})` }}
                                    />
                                    <div className={styles.badge}>{tour.type}</div>
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <span className={styles.metaItem}>
                                            <Clock size={16} /> {tour.duration}
                                        </span>
                                    </div>
                                    <h3 className={styles.cardTitle}>{tour.title}</h3>
                                    <Link href={tour.href} className={styles.link}>
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
