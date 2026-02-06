import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Visa & Immigration | Phu Quoc Travel",
    description: "Visa exemption rules for Phu Quoc Island.",
};

export default function VisaPage() {
    return (
        <main>
            <HeroSub
                title="Immigration Procedures"
                subtitle="Visa Exemption Policy"
                image="/images/hero/slide-4.jpg"
            />
            <section className="section-padding container">
                <h2>30-Day Visa Exemption</h2>
                <p>Phu Quoc offers a special 30-day visa exemption for all international tourists flying directly to the island.</p>
            </section>
        </main>
    );
}
