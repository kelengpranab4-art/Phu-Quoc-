import Card from "../Card/Card";
import ScrollReveal from "../UI/ScrollReveal";
import styles from "./Highlights.module.css";

const highlightsData = [
    {
        title: "Beaches & Islands",
        description: "Explore the pristine white sands of Sao Beach, Starfish Beach, and the anarchy of the An Thoi archipelago.",
        image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop",
        href: "/beaches"
    },
    {
        title: "Things To Do",
        description: "From the world's longest cable car to snorkeling in coral reefs, discover endless adventures.",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do"
    },
    {
        title: "Food & Nightlife",
        description: "Savor fresh seafood at the Night Market or enjoy a cocktail at a beachside bar.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        href: "/food"
    }
];

export default function Highlights() {
    return (
        <section className="section-padding">
            <div className="container">
                <div className={styles.header}>
                    <ScrollReveal>
                        <h5 className={styles.subtitle}>Explore Phu Quoc</h5>
                        <h2 className={styles.title}>The Pearl of Vietnam</h2>
                        <p className={styles.intro}>
                            Whether you're looking for relaxation or adventure, Phu Quoc has something for everyone.
                            Dive into our curated guides to plan your perfect trip.
                        </p>
                    </ScrollReveal>
                </div>
                <div className={styles.grid}>
                    {highlightsData.map((item, index) => (
                        <ScrollReveal key={index} delay={index * 0.1}>
                            <Card {...item} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
