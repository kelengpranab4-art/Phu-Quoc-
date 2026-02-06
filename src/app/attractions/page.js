import HeroSub from "../../components/HeroSub/HeroSub";
import Card from "../../components/Card/Card";
import styles from "./page.module.css";

const attractions = [
    {
        title: "Hon Thom Cable Car",
        description: "The world's longest 3-wire sea cable car takes you from An Thoi town to Hon Thom Island. Enjoy breathtaking aerial views of the archipelago.",
        image: "https://images.unsplash.com/photo-1597089542047-b987b539825b?q=80&w=1000&auto=format&fit=crop",
        href: "#"
    },
    {
        title: "VinWonders Phu Quoc",
        description: "Vietnam's largest theme park with 6 subdivisions including a water park, aquarium, and thrill rides. A full day of fun for families.",
        image: "https://images.unsplash.com/photo-1628003616640-5e364af14f9d?q=80&w=1000&auto=format&fit=crop", // Placeholder
        href: "#"
    },
    {
        title: "Vinpearl Safari",
        description: "Vietnam's first open zoo where you can see animals in their natural semi-wild habitats. Don't miss the bus tour through the safari.",
        image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=1000&auto=format&fit=crop", // Lion
        href: "#"
    },
    {
        title: "Grand World Phu Quoc",
        description: "Known as the 'Sleepless City', featuring the Venice canal, colorful shophouses, and the spectacular 'Charm of Venice' water show.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1000&auto=format&fit=crop", // Venice like
        href: "#"
    },
    {
        title: "Phu Quoc National Park",
        description: "Covering more than 50% of the island, the national park offers lush trails for hiking and discovering local flora and fauna.",
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop",
        href: "#"
    },
    {
        title: "Ham Ninh Fishing Village",
        description: "One of the oldest fishing villages on the island. A great place to witness local life and enjoy fresh seafood at affordable prices.",
        image: "https://images.unsplash.com/photo-1566419808810-75f8a0031862?q=80&w=1000&auto=format&fit=crop",
        href: "#"
    }
];

export const metadata = {
    title: "Top 10 Attractions in Phu Quoc | Theme Parks & Nature",
    description: "Discover the must-visit attractions in Phu Quoc: Cable Car, VinWonders, Safari, Grand World, and more.",
};

export default function Attractions() {
    return (
        <main>
            <HeroSub
                title="Must-See Attractions"
                subtitle="Explore & Experience"
                image="https://images.unsplash.com/photo-1590480597638-3169e6b377b0?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Highlights of the Pearl Island</h2>
                    <p>
                        Beyond the beaches, Phu Quoc is packed with world-class attractions.
                        From record-breaking cable cars to immersive theme parks and untouched nature,
                        adventure awaits at every corner.
                    </p>
                </div>

                <div className={styles.grid}>
                    {attractions.map((attraction, index) => (
                        <Card key={index} {...attraction} buttonText="Ticket Info" />
                    ))}
                </div>
            </div>
        </main>
    );
}
