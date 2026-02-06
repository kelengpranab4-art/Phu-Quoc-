import HeroSub from "../../../components/HeroSub/HeroSub";
import Card from "../../../components/Card/Card";
import styles from "../page.module.css"; // Reuse tour styles

const packages = [
    {
        title: "Family Fun (4D3N)",
        description: "Packed with fun for all ages. Includes tickets to VinWonders and Safari, plus a relaxing day at a kid-friendly beach.",
        image: "https://images.unsplash.com/photo-1628003616640-5e364af14f9d?q=80&w=1000&auto=format&fit=crop",
        href: "/contact?package=FamilyFun"
    },
    {
        title: "Phu Quoc Explorer (5D4N)",
        description: "The complete island experience. Safari, cable car ride, island hopping with snorkeling, and a visit to the Pepper Farm.",
        image: "https://images.unsplash.com/photo-1575550959106-5a7defe28b56?q=80&w=1000&auto=format&fit=crop",
        href: "/contact?package=Explorer"
    },
    {
        title: "Relax & Play (4D3N)",
        description: "Stay at a resort with a water park and kids club. Parents get relaxation time while kids have endless fun.",
        image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000&auto=format&fit=crop",
        href: "/contact?package=RelaxPlay"
    }
];

export const metadata = {
    title: "Phu Quoc Family Tour Packages | Kids & Group Friendly",
    description: "Unforgettable family vacations in Phu Quoc. Tours include VinWonders, Safari, safe beaches, and kid-friendly resorts.",
};

export default function Family() {
    return (
        <main>
            <HeroSub
                title="Family & Group Tours"
                subtitle="Memories For A Lifetime"
                image="https://images.unsplash.com/photo-1605886367566-da8636b04803?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Fun For Everyone</h2>
                    <p>
                        Traveling with kids or a large group? We take the stress out of planning.
                        Our family packages are designed to ensure safety, comfort, and entertainment
                        for travelers of all ages.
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
