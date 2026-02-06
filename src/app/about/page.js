import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "About Us | Phu Quoc Travel",
    description: "Learn about our mission to showcase the beauty of Phu Quoc Island to the world.",
};

export default function AboutPage() {
    return (
        <main>
            <HeroSub
                title="About Us"
                subtitle="Our Journey & Mission"
                image="/images/hero/slide-1.jpg"
            />
            <section className="section-padding container">
                <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
                    <h2 style={{ marginBottom: "20px", fontSize: "2rem" }}>Welcome to Phu Quoc Travel</h2>
                    <p style={{ marginBottom: "16px", lineHeight: "1.8" }}>
                        We are a team of locals and travel enthusiasts dedicated to showing you the true magic of Phu Quoc Island.
                        From the pristine white sands of Sao Beach to the bustling night markets of Duong Dong, we curate experiences that go beyond the ordinary.
                    </p>
                    <p style={{ lineHeight: "1.8" }}>
                        Our mission is simple: to provide you with the most authentic, seamless, and unforgettable travel experience.
                        Whether you're looking for luxury resorts, hidden local food spots, or adventurous island-hopping tours, we are your trusted guide.
                    </p>
                </div>
            </section>
        </main>
    );
}
