import HeroSub from "../../../components/HeroSub/HeroSub";
import Card from "../../../components/Card/Card";
import styles from "../page.module.css"; // Reuse tour styles

const packages = [
    {
        title: "Romantic Escape (4D3N)",
        description: "The ultimate romantic getaway. Includes 5-star beachfront resort stay, private sunset cruise, and candlelit dinner on the beach.",
        image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000&auto=format&fit=crop",
        href: "/contact?package=RomanticEscape"
    },
    {
        title: "Luxury Honeymoon (5D4N)",
        description: "Experience the height of luxury. Private pool villa, couple's spa treatment, and a private tour of the southern islands.",
        image: "https://images.unsplash.com/photo-1571474004502-332308e90678?q=80&w=1000&auto=format&fit=crop",
        href: "/contact?package=LuxuryHoneymoon"
    },
    {
        title: "Adventure for Two (4D3N)",
        description: "For active couples. Includes snorkeling, trekking in the national park, and a motorbike tour of the island.",
        image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop",
        href: "/contact?package=AdventureTwo"
    }
];

export const metadata = {
    title: "Phu Quoc Honeymoon Packages | Romantic Getaways",
    description: "Celebrate your love in paradise. Our curated Phu Quoc honeymoon packages offer luxury, privacy, and unforgettable romantic experiences.",
};

export default function Honeymoon() {
    return (
        <main>
            <HeroSub
                title="Honeymoon Packages"
                subtitle="Love In Paradise"
                image="https://images.unsplash.com/photo-1515994025983-49ca3be7a4d5?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Begin Your Forever Here</h2>
                    <p>
                        Phu Quoc is the perfect backdrop for your love story. From secluded beaches
                        to world-class luxury resorts, we specialize in crafting romantic experiences
                        that you will cherish forever.
                    </p>
                </div>

                <div className={styles.grid}>
                    {packages.map((item, index) => (
                        <Card key={index} {...item} buttonText="Enquire Now" />
                    ))}
                </div>
            </div>
        </main>
    );
}
