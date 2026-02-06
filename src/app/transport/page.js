import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Transportation | Phu Quoc Travel",
    description: "Guide to getting around Phu Quoc Island.",
};

export default function TransportPage() {
    return (
        <main>
            <HeroSub
                title="Transportation"
                subtitle="Getting Around the Island"
                image="/images/hero/slide-2.jpg"
            />
            <section className="section-padding container">
                <h2>Rentals & Taxis</h2>
                <p>Information about motorbike rentals, taxis, and Grab services in Phu Quoc.</p>
                {/* Placeholder content */}
            </section>
        </main>
    );
}
