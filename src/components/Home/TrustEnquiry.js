import Link from "next/link";
import { ShieldCheck, UserCheck, Heart, MessageCircle } from "lucide-react";
import ScrollReveal from "../UI/ScrollReveal";
import styles from "./TrustEnquiry.module.css";

const features = [
    {
        icon: <ShieldCheck size={40} />,
        title: "Official Partners",
        description: "Licensed and trusted by local tourism boards."
    },
    {
        icon: <UserCheck size={40} />,
        title: "Local Experts",
        description: "Our team lives here and knows every hidden gem."
    },
    {
        icon: <Heart size={40} />,
        title: "Tailored For You",
        description: "Every itinerary is customized to your preferences."
    }
];

export default function TrustEnquiry() {
    return (
        <section className="section-padding">
            <div className="container">
                <div className={styles.wrapper}>
                    <div className={styles.content}>
                        <ScrollReveal>
                            <h5 className={`text-gold ${styles.subtitle}`}>Why Choose Us</h5>
                            <h2 className={styles.title}>Your Trusted Phu Quoc Guides</h2>
                            <p className={styles.description}>
                                We don't just sell tours; we craft experiences. With years of local expertise
                                and a passion for hospitality, we ensure your trip to Phu Quoc is seamless,
                                safe, and unforgettable.
                            </p>
                        </ScrollReveal>
                        <div className={styles.features}>
                            {features.map((feature, index) => (
                                <ScrollReveal key={index} delay={0.2 + (index * 0.1)} className={styles.feature}>
                                    <div className={styles.icon}>{feature.icon}</div>
                                    <div>
                                        <h4 className={styles.featureTitle}>{feature.title}</h4>
                                        <p className={styles.featureDesc}>{feature.description}</p>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                        <ScrollReveal delay={0.5} className={styles.actions}>
                            <Link href="/contact" className="btn btn-primary">
                                Start Planning
                            </Link>
                            <a href="https://wa.me/84123456789" className={`btn ${styles.whatsappBtn}`}>
                                <MessageCircle size={20} style={{ marginRight: "8px" }} />
                                Chat on WhatsApp
                            </a>
                        </ScrollReveal>
                    </div>
                    <ScrollReveal delay={0.3} className={styles.imageCol}>
                        <div className={styles.imageWrapper}>
                            <div
                                className={styles.image}
                                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596895111956-bf1cf0599ce5?q=80&w=1000&auto=format&fit=crop')" }}
                            />
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    );
}
