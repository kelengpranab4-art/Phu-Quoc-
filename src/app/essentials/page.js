import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Travel Essentials | Phu Quoc Travel",
    description: "What to pack for your Phu Quoc trip.",
};

export default function EssentialsPage() {
    return (
        <main>
            <HeroSub
                title="Travel Essentials"
                subtitle="What to Bring"
                image="/images/hero/slide-3.jpg"
            />
            <section className="section-padding container">
                <h2>Packing List</h2>
                <p>Sunscreen, swimwear, insect repellent, and light clothing are must-haves.</p>
            </section>
        </main>
    );
}
