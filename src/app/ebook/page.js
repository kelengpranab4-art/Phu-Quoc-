import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Travel Ebook | Phu Quoc Travel",
    description: "Download our free travel guide.",
};

export default function EbookPage() {
    return (
        <main>
            <HeroSub
                title="Travel Ebook"
                subtitle="Download Your Guide"
                image="/images/hero/slide-1.jpg"
            />
            <section className="section-padding container">
                <h2>Free Travel Guide</h2>
                <p>Coming soon! A comprehensive PDF guide to the island.</p>
            </section>
        </main>
    );
}
