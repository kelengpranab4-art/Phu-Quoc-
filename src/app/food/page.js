import HeroSub from "../../components/HeroSub/HeroSub";
import Card from "../../components/Card/Card";
import styles from "./page.module.css";

const foodSpots = [
    {
        title: "Phu Quoc Night Market",
        description: "The island's most lively spot for dinner. Try fresh grilled seafood, stir-fried ice cream, and local snacks.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        href: "#"
    },
    {
        title: "Bun Quay Kien Xay",
        description: "A must-try local specialty. 'Stirring Noodles' where you make your own dipping sauce. A unique culinary experience.",
        image: "https://images.unsplash.com/photo-1511690656952-34342d5c71b5?q=80&w=1000&auto=format&fit=crop",
        href: "#"
    },
    {
        title: "Chuon Chuon Bistro",
        description: "Perched on a hill, this bistro helps offers the best panoramic views of Duong Dong town and the ocean, especially at sunset.",
        image: "https://images.unsplash.com/photo-1601056639638-312985854f3b?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "#"
    },
    {
        title: "Ham Ninh Fishing Village",
        description: "Famous for the cheapest and freshest sentinel crabs. Enjoy a rustic meal sitting over the water.",
        image: "https://images.unsplash.com/photo-1566419808810-75f8a0031862?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "#"
    }
];

export const metadata = {
    title: "Food & Nightlife in Phu Quoc | Night Markets & Seafood",
    description: "A guide to the best food and nightlife in Phu Quoc. From street food at the Night Market to sunset beach bars.",
};

export default function Food() {
    return (
        <main>
            <HeroSub
                title="Taste of the Island"
                subtitle="Food & Nightlife"
                image="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Eat, Drink & Explore</h2>
                    <p>
                        Phu Quoc is a paradise for foodies. Fresh seafood is abundant and affordable.
                        When the sun goes down, the island comes alive with night markets and beach bars.
                    </p>
                </div>

                <div className={styles.grid}>
                    {foodSpots.map((spot, index) => (
                        <Card key={index} {...spot} buttonText="More Info" />
                    ))}
                </div>
            </div>
        </main>
    );
}
