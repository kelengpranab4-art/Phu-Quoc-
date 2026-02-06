import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import CustomCursor from "../components/UI/CustomCursor";
import SmoothScroll from "../components/UI/SmoothScroll";
import FloatingContact from "../components/UI/FloatingContact";
import FloatingHelp from "../components/UI/FloatingHelp";
import ScrollProgress from "../components/UI/ScrollProgress";
import { GestureProvider } from "../components/UI/GestureContext";
import GestureHUD from "../components/UI/GestureHUD";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import "leaflet/dist/leaflet.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  title: "Phu Quoc for you - The Ultimate Travel Guide",
  description: "Discover Phu Quoc Island with our premium travel guide and curated tour packages.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
        <GestureProvider>
          <ScrollProgress />
          <SmoothScroll />
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
          <FloatingContact />
          <FloatingHelp />
          <GestureHUD />
        </GestureProvider>
      </body>
    </html>
  );
}
