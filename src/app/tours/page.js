import HeroSub from "../../components/HeroSub/HeroSub";
import ActivityCard from "../../components/ThingsToDo/ActivityCard";
import styles from "./page.module.css";

const tourPackages = [
    {
        id: "honeymoon",
        title: "Romantic Honeymoon Escape",
        description: "A 4-day luxurious getaway for couples. Includes private sunset dinner, couple's spa treatment, and island hopping.",
        image: "https://images.unsplash.com/photo-1515994025983-49ca3be7a4d5?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/honeymoon",
        category: "Packages",
        price: 850,
        originalPrice: 990,
        rating: 4.9,
        reviewCount: 45,
        duration: "4 Days",
        features: ["Private Sunset Dinner", "Luxury Spa Treatment"]
    },
    {
        id: "family",
        title: "Family Fun Adventure",
        description: "5 days of excitement for the whole family. VinWonders, Safari, snorkeling, and kid-friendly beach resorts.",
        image: "https://images.unsplash.com/photo-1571474004502-332308e90678?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/family",
        category: "Family",
        price: 1200,
        originalPrice: 1500,
        rating: 4.8,
        reviewCount: 82,
        duration: "5 Days",
        features: ["All-in-one Entry Tickets", "Family Speedboat Tour"]
    },
    {
        id: "island-hopping-tour",
        title: "Ultimate Island Hopping",
        description: "Full-day speedboat tour visiting the 4 most beautiful islands in the An Thoi archipelago. Lunch included.",
        image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/island-hopping",
        category: "Adventure",
        price: 65,
        originalPrice: 85,
        rating: 4.7,
        reviewCount: 210,
        duration: "Full Day",
        features: ["4 Islands Visit", "Seafood BBQ Lunch"],
        isHot: true
    },
    {
        id: "discovery",
        title: "Phu Quoc Discovery",
        description: "The perfect introductory tour covering North and South island highlights including the Pepper Farm and Prison.",
        image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/discovery",
        category: "Cultural",
        price: 45,
        rating: 4.6,
        reviewCount: 156,
        duration: "3 Days",
        features: ["Local Culture Guide", "All Transport Included"]
    },
    {
        id: "luxury-retreat",
        title: "Luxury Retreat",
        description: "Stay in 5-star resorts with all-inclusive amenities. Designed for travelers seeking pure relaxation.",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/luxury",
        category: "Luxury",
        price: 1500,
        originalPrice: 1800,
        rating: 5.0,
        reviewCount: 28,
        duration: "Flexible",
        features: ["5-Star Beach Resort", "Private Chauffeur"]
    },
    {
        id: "culture",
        title: "Culinary & Culture",
        description: "Explore local markets, visit a fish sauce factory, and learn to cook Vietnamese dishes with a local chef.",
        image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop",
        href: "/tours/culture",
        category: "Culinary",
        price: 55,
        originalPrice: 70,
        rating: 4.8,
        reviewCount: 134,
        duration: "6 Hours",
        features: ["Cooking Masterclass", "Market Food Tour"]
    }
];

export const metadata = {
    title: "Phu Quoc Tour Packages | Honeymoon, Family & Group Tours",
    description: "Browse our best-selling Phu Quoc tour packages. Customizable itineraries for couples, families, and groups.",
};

export default function Tours() {
    return (
        <main>
            <HeroSub
                title="Curated Tour Packages"
                subtitle="Experience It All"
                image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Find Your Perfect Itinerary</h2>
                    <p>
                        We have designed these packages to showcase the very best of Phu Quoc.
                        All our tours are fully customizable to suit your pace and preferences.
                    </p>
                </div>

                <div className={styles.grid}>
                    {tourPackages.map((tour, index) => (
                        <ActivityCard key={index} {...tour} />
                    ))}
                </div>
            </div>
        </main>
    );
}
