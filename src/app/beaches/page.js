import HeroSub from "../../components/HeroSub/HeroSub";
import styles from "./page.module.css";
import { MapPin, Sun, Umbrella } from "lucide-react";

const beaches = [
    {
        name: "Sao Beach",
        description: "Often cited as one of the best beaches in Vietnam, Sao Beach is famous for its powdery white sand and crystal-clear turquoise water. It's the perfect spot for swimming, sunbathing, and enjoying fresh seafood at beachfront restaurants.",
        highlights: ["White Sand", "Calm Waters", "Water Sports"],
        image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "Starfish Beach (Rach Vem)",
        description: "A secluded paradise on the northern coast, famous for the red starfish that inhabit the shallow waters. Access can be an adventure via a dirt road, but the tranquility and unique marine life are well worth the journey.",
        highlights: ["Red Starfish", "Floating Restaurants", "Secluded"],
        image: "https://images.unsplash.com/photo-1682686580950-960d1d513532?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "Long Beach (Bai Truong)",
        description: "Stretching along the western coast, Long Beach is known for its spectacular sunsets. It's the most developed beach area with numerous resorts, beach bars, and vibrant nightlife.",
        highlights: ["Sunsets", "Nightlife", "Luxury Resorts"],
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000&auto=format&fit=crop"
    },
    {
        name: "Ong Lang Beach",
        description: "Located on the west coast north of the main town, Ong Lang offers a more relaxed and peaceful atmosphere compared to Long Beach. Rocky outcrops divide the sandy stretches, creating private nooks.",
        highlights: ["Peaceful", "Rocky Outcrops", "Great for Couples"],
        image: "https://images.unsplash.com/photo-1610996884635-c28f097017ba?q=80&w=1000&auto=format&fit=crop"
    }
];

export const metadata = {
    title: "Best Beaches in Phu Quoc | Sao Beach, Starfish Beach & More",
    description: "Explore the stunning beaches of Phu Quoc Island. From the white sands of Sao Beach to the famous sunsets of Long Beach.",
};

export default function Beaches() {
    return (
        <main>
            <HeroSub
                title="Sun, Sand & Sea"
                subtitle="Beaches & Islands"
                image="https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Paradise Found</h2>
                    <p>
                        Phu Quoc is home to some of the most beautiful beaches in Southeast Asia.
                        Whether you're looking for a lively atmosphere with beach bars or a secluded
                        cove to relax in solitude, you'll find your perfect spot here.
                    </p>
                </div>

                <div className={styles.beachList}>
                    {beaches.map((beach, index) => (
                        <div key={index} className={styles.beachCard}>
                            <div
                                className={styles.image}
                                style={{ backgroundImage: `url(${beach.image})` }}
                            ></div>
                            <div className={styles.content}>
                                <h3 className={styles.beachTitle}>{beach.name}</h3>
                                <p className={styles.description}>{beach.description}</p>
                                <div className={styles.highlights}>
                                    {beach.highlights.map((tag, i) => (
                                        <span key={i} className={styles.tag}>
                                            <Sun size={14} style={{ marginRight: "4px" }} /> {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}
