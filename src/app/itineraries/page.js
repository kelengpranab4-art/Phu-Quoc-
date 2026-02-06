import HeroSub from "../../components/HeroSub/HeroSub";
import { Clock, Map, CheckCircle } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";

const itineraries = [
    {
        title: "3 Days in Paradise",
        subtitle: "The Essentials",
        summary: "Perfect for a weekend getaway. Covers the main beaches and key attractions.",
        days: [
            "Day 1: Arrival & Sunset at Sunset Sanato",
            "Day 2: 4-Island Speedboat Tour & Cable Car",
            "Day 3: Sao Beach, Souvenir Shopping & Departure"
        ]
    },
    {
        title: "4 Days: Adventure & Culture",
        subtitle: "Best Seller",
        summary: "A balanced mix of relaxation, adventure, and local culture.",
        days: [
            "Day 1: Arrival, Grand World & Teddy Bear Museum",
            "Day 2: VinWonders & Vinpearl Safari",
            "Day 3: Island Hopping, Snorkeling & Night Market",
            "Day 4: Pepper Farm, Fish Sauce Factory & Departure"
        ]
    },
    {
        title: "5 Days: The Ultimate Experience",
        subtitle: "Deep Dive",
        summary: "Explore every corner of the island at a relaxed pace.",
        days: [
            "Day 1: North Island Exploration (Grand World, Safari)",
            "Day 2: VinWonders Full Day of Fun",
            "Day 3: South Island Cable Car & Island Hopping",
            "Day 4: East Coast Sunrise (Ham Ninh) & Sao Beach",
            "Day 5: Luxury Spa, Relax & Departure"
        ]
    }
];

export const metadata = {
    title: "Phu Quoc Itineraries | 3 Day, 4 Day & 5 Day Guides",
    description: "Plan your perfect trip with our suggested Phu Quoc itineraries. Optimized for 3, 4, and 5-day stays.",
};

export default function Itineraries() {
    return (
        <main>
            <HeroSub
                title="Suggested Itineraries"
                subtitle="Plan Your Journey"
                image="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Sample Travel Plans</h2>
                    <p>
                        Whether you are here for a quick weekend escape or a week-long exploration,
                        these itineraries are crafted to help you make the most of your time.
                    </p>
                </div>

                <div className={styles.list}>
                    {itineraries.map((item, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.header}>
                                <span className={styles.tag}>{item.subtitle}</span>
                                <h3>{item.title}</h3>
                                <p className={styles.summary}>{item.summary}</p>
                            </div>
                            <div className={styles.timeline}>
                                {item.days.map((day, i) => (
                                    <div key={i} className={styles.day}>
                                        <CheckCircle size={20} className={styles.check} />
                                        <span>{day}</span>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.action}>
                                <Link href="/contact" className="btn btn-primary">
                                    Customize This Plan
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
