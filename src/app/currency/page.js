import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Currency Exchange | Phu Quoc Travel",
    description: "Money changers and ATM information.",
};

export default function CurrencyPage() {
    return (
        <main>
            <HeroSub
                title="Currency Exchange"
                subtitle="VND & Payments"
                image="/images/hero/slide-3.jpg"
            />
            <section className="section-padding container">
                <h2>Vietnamese Dong (VND)</h2>
                <p>Currency exchange is available at the airport, banks, and major resorts. ATMs are widely available in Duong Dong.</p>
            </section>
        </main>
    );
}
