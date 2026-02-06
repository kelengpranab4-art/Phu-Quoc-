import Hero from "../components/Hero/Hero";
import ExperienceCards from "../components/Home/ExperienceCards";
import EssenceSection from "../components/Home/EssenceSection";
import InteractiveGallery from "../components/Home/InteractiveGallery";
import FinalCTA from "../components/Home/FinalCTA";
import SearchBar from "../components/Booking/SearchBar";
import FlashDeals from "../components/Booking/FlashDeals";
import TrustBadges from "../components/Booking/TrustBadges";
import DealsShowcase from "../components/Home/DealsShowcase";
import DiscoveryGuide from "../components/Home/DiscoveryGuide";
import Destinations from "../components/Home/Destinations";
import EssentialInfo from "../components/Home/EssentialInfo";
import BlogPreview from "../components/Home/BlogPreview";
import Newsletter from "../components/Newsletter/Newsletter";
import NightlifeSlider from "../components/Home/NightlifeSlider";
import TrustEnquiry from "../components/Home/TrustEnquiry";
import WeatherWidget from "../components/Home/WeatherWidget";
import InteractiveMap from "../components/Home/InteractiveMap";
import DatePicker from "../components/Booking/DatePicker";

export default function Home() {
  return (
    <main>
      <Hero />
      <ExperienceCards />
      <EssenceSection />
      <InteractiveGallery />
      <Destinations />
      <InteractiveMap />
      <SearchBar />
      <DatePicker />
      <WeatherWidget />
      <DealsShowcase />
      <FinalCTA />
      <Newsletter />
      <EssentialInfo />
      <BlogPreview />
      <NightlifeSlider />
      <TrustEnquiry />
    </main>
  );
}
