import HeroSub from "../../components/HeroSub/HeroSub";
import { ShieldCheck, UserCheck, Heart, Clock, Award, Smile } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";

const reasons = [
    {
        icon: <ShieldCheck size={40} />,
        title: "100% Trusted & Licensed",
        description: "We are a fully licensed travel operator in Vietnam. Your booking is safe, secure, and backed by our guarantee."
    },
    {
        icon: <UserCheck size={40} />,
        title: "Local Expert Guides",
        description: "Our team consists of Phuc Quoc locals who know every hidden beach, secret eatery, and cultural nuance."
    },
    {
        icon: <Heart size={40} />,
        title: "Tailor-Made Experiences",
        description: "We don't believe in cookie-cutter tours. We customize every itinerary to match your specific interests and pace."
    },
    {
        icon: <Clock size={40} />,
        title: "24/7 On-Island Support",
        description: "We are right here on the island with you. If you need anything at any time, we are just a phone call away."
    },
    {
        icon: <Award size={40} />,
        title: "Best Price Guarantee",
        description: "Direct partnerships with hotels and attraction providers allow us to offer you the best rates without hidden fees."
    },
    {
        icon: <Smile size={40} />,
        title: "Hassle-Free Planning",
        description: "From airport transfers to restaurant reservations, we handle all the logistics so you can just relax and enjoy."
    }
];

export const metadata = {
    title: "Why Choose Us | Phu Quoc Travel Specialists",
    description: "Learn why we are the leading travel specialists in Phu Quoc. Local expertise, 24/7 support, and trusted service.",
};

export default function WhyUs() {
    return (
        <main>
            <HeroSub
                title="Why Choose Phu Quoc Travel"
                subtitle="Your Trusted Partner"
                image="https://images.unsplash.com/photo-1540206395-688085723adb?q=80&w=2560&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>More Than Just A Travel Agency</h2>
                    <p>
                        We are passionate storytellers, dedicated hosts, and ambassadors of Phu Quoc Island.
                        Our mission is to show you the authentic beauty of our home, ensuring you leave with
                        memories that last a lifetime.
                    </p>
                </div>

                <div className={styles.grid}>
                    {reasons.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.icon}>{item.icon}</div>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.description}>{item.description}</p>
                        </div>
                    ))}
                </div>

                <div className={styles.cta}>
                    <h3>Ready To Experience the Difference?</h3>
                    <Link href="/contact" className="btn btn-primary">
                        Plan My Trip With Experts
                    </Link>
                </div>
            </div>
        </main>
    );
}
