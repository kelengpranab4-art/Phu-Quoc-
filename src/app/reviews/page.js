import ReelSection from "../../components/Reviews/ReelSection";
import HeroSub from "../../components/HeroSub/HeroSub";

export const metadata = {
    title: "Traveler Stories | Phu Quoc Reviews",
    description: "Watch stories from travelers who have experienced the magic of Phu Quoc. Share your own memories.",
};

export default function ReviewsPage() {
    return (
        <main>
            <HeroSub
                title="Traveler Stories"
                subtitle="Memories in Motion"
                image="/images/hero/slide-3.jpg"
            />
            <ReelSection />
        </main>
    );
}
