'use client';

import { useState } from 'react';
import HeroSub from "../../components/HeroSub/HeroSub";
import { ChevronDown } from "lucide-react";
import styles from "./page.module.css";

const guides = [
    {
        emoji: "✈️",
        title: "Visa Information",
        color: "#667eea",
        gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        summary: "30-day visa exemption for direct flights to Phu Quoc",
        content: `Phu Quoc offers a unique 30-day visa exemption for all international tourists flying directly to the island. This makes it incredibly easy to visit without the hassle of obtaining a visa beforehand.`,
        details: [
            "✓ 30-day visa exemption for direct international flights",
            "✓ Valid passport with at least 6 months validity",
            "✓ Return or onward ticket required",
            "✓ For mainland Vietnam travel, standard visa needed",
            "✓ Extensions available at immigration office"
        ]
    },
    {
        emoji: "🌤️",
        title: "Best Time To Visit",
        color: "#f093fb",
        gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
        summary: "November to April offers perfect weather conditions",
        content: `The dry season from November to April is ideal with sunny skies, calm seas, and temperatures around 25-28°C. This is peak season for beach activities and water sports.`,
        details: [
            "🌞 Dry Season (Nov-Apr): Sunny, calm seas, perfect for beaches",
            "🌧️ Rainy Season (May-Oct): Lush greenery, fewer tourists, lower prices",
            "🌡️ Average temperature: 25-28°C year-round",
            "🌊 Best diving/snorkeling: December to March",
            "🎉 Peak season: December to February"
        ]
    },
    {
        emoji: "💰",
        title: "Currency & Payments",
        color: "#4facfe",
        gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
        summary: "Vietnamese Dong (VND) - Cash is widely preferred",
        content: `The official currency is Vietnamese Dong (VND). While credit cards are accepted at hotels and larger establishments, cash remains king for local markets, street food, and small vendors.`,
        details: [
            "💵 Currency: Vietnamese Dong (VND)",
            "🏧 ATMs widely available in Duong Dong town",
            "💳 Credit cards accepted at hotels and resorts",
            "💸 USD also accepted at tourist areas",
            "🍜 Cash essential for street food and markets",
            "💡 Tip: Withdraw larger amounts to minimize ATM fees"
        ]
    },
    {
        emoji: "🚗",
        title: "Getting Around",
        color: "#43e97b",
        gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
        summary: "Taxis, motorbikes, and free VinBus available",
        content: `Transportation on Phu Quoc is convenient and affordable. Options range from taxis and ride-hailing apps to motorbike rentals for the adventurous. VinBus offers free electric bus routes connecting major attractions.`,
        details: [
            "🚕 Taxis: Safe and metered (Mai Linh, Sasco)",
            "📱 Grab app: Convenient ride-hailing service",
            "🏍️ Motorbike rental: 150,000-200,000 VND/day",
            "🚌 VinBus: FREE electric buses to major attractions",
            "🚙 Car rental: Available with driver",
            "⚠️ International driving license required for self-drive"
        ]
    },
    {
        emoji: "🏨",
        title: "Where to Stay",
        color: "#fa709a",
        gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
        summary: "From budget hostels to luxury beachfront resorts",
        content: `Phu Quoc offers accommodation for every budget. Long Beach has the most options, from budget-friendly guesthouses to 5-star resorts. For a quieter experience, consider Ong Lang or Sao Beach areas.`,
        details: [
            "🏖️ Long Beach: Most hotels, restaurants, nightlife",
            "🌴 Ong Lang: Quiet, boutique resorts, romantic",
            "⭐ Sao Beach: Pristine beach, limited but premium options",
            "💰 Budget: $15-30/night (hostels, guesthouses)",
            "🏨 Mid-range: $40-100/night (3-4 star hotels)",
            "✨ Luxury: $150+/night (5-star resorts, villas)",
            "📅 Book ahead during peak season (Dec-Feb)"
        ]
    },
    {
        emoji: "🍜",
        title: "Food & Dining",
        color: "#30cfd0",
        gradient: "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
        summary: "Fresh seafood, Vietnamese cuisine, and night markets",
        content: `Phu Quoc is a food lover's paradise! Fresh seafood is the star, caught daily and prepared in countless delicious ways. Don't miss the famous night markets for authentic local cuisine at unbeatable prices.`,
        details: [
            "🦞 Must-try: Fresh seafood, grilled fish, squid",
            "🍲 Local specialties: Bun quay, Banh canh",
            "🌙 Dinh Cau Night Market: Authentic street food",
            "🏖️ Beachfront restaurants: Fresh catch of the day",
            "💵 Street food: $2-5 per meal",
            "🍽️ Mid-range restaurants: $10-20 per person",
            "🥂 Fine dining: $30+ per person",
            "🥥 Try local fish sauce and black pepper!"
        ]
    },
    {
        emoji: "📱",
        title: "Connectivity & SIM Cards",
        color: "#a8edea",
        gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        summary: "Excellent 4G coverage and affordable data plans",
        content: `Staying connected in Phu Quoc is easy and affordable. Major Vietnamese carriers offer excellent 4G coverage across the island. Tourist SIM cards with data packages are available at the airport and convenience stores.`,
        details: [
            "📶 Excellent 4G/5G coverage island-wide",
            "📞 Major carriers: Viettel, Vinaphone, Mobifone",
            "💳 Tourist SIM: 100,000-300,000 VND (7-30 days)",
            "📊 Data packages: 3GB-unlimited options",
            "🛫 Available at airport arrival hall",
            "🏪 Also at convenience stores (Circle K, Mini Stop)",
            "📡 Most hotels/cafes offer free WiFi",
            "💡 Viettel recommended for best coverage"
        ]
    },
    {
        emoji: "⚠️",
        title: "Safety & Health Tips",
        color: "#ffecd2",
        gradient: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
        summary: "Generally safe with basic precautions needed",
        content: `Phu Quoc is very safe for tourists. Violent crime is rare, but take standard precautions with valuables. The main health concerns are sun exposure, dehydration, and occasional stomach issues from street food.`,
        details: [
            "✅ Very safe destination, low crime rate",
            "🔒 Keep valuables in hotel safe",
            "☀️ Use high SPF sunscreen (tropical sun is strong!)",
            "💧 Stay hydrated - drink bottled water only",
            "🏥 Pharmacies widely available for minor issues",
            "🦟 Mosquito repellent recommended (dengue prevention)",
            "🍽️ Eat at busy street stalls (high turnover = fresh food)",
            "🚑 Emergency: 115 (ambulance), 113 (police)",
            "💊 Travel insurance highly recommended"
        ]
    },
    {
        emoji: "🎭",
        title: "Culture & Etiquette",
        color: "#ff9a9e",
        gradient: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)",
        summary: "Respectful, friendly culture - dress modestly at temples",
        content: `Vietnamese culture values respect, politeness, and modesty. While Phu Quoc is tourist-friendly and relaxed, showing cultural awareness will enhance your experience and interactions with locals.`,
        details: [
            "🙏 Greet with a smile and slight bow",
            "👕 Dress modestly at temples (cover shoulders/knees)",
            "🏖️ Swimwear only at beach/pool areas",
            "👞 Remove shoes when entering homes/temples",
            "🤝 Use both hands when giving/receiving items",
            "📸 Ask permission before photographing locals",
            "💰 Bargaining expected at markets (be friendly!)",
            "🍚 Try to finish your food (shows appreciation)",
            "🗣️ Learn basic Vietnamese phrases - locals appreciate it!"
        ]
    },
    {
        emoji: "📸",
        title: "Photography Tips",
        color: "#ffecd2",
        gradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)",
        summary: "Golden hour, beaches, and night markets are photo gold",
        content: `Phu Quoc is incredibly photogenic! From pristine beaches to colorful night markets, you'll find endless photo opportunities. The best light is during golden hour - sunrise and sunset.`,
        details: [
            "🌅 Best time: Golden hour (6-7am, 5-6pm)",
            "🏖️ Top spots: Sao Beach, Long Beach sunset, Dinh Cau Rock",
            "🌙 Night markets: Colorful, vibrant atmosphere",
            "🚡 Cable car: Stunning aerial views",
            "🌊 Underwater: Bring waterproof camera for snorkeling",
            "📱 Drone: Allowed but check local regulations",
            "🎨 Instagram spots: Coconut Prison, Phu Quoc United Center",
            "💡 Tip: Protect camera from sand and humidity",
            "🤳 Respect privacy - ask before photographing people"
        ]
    }
];

export default function Guide() {
    const [expandedIndex, setExpandedIndex] = useState(null);

    const toggleAccordion = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    };

    return (
        <main>
            <HeroSub
                title="Complete Travel Guide"
                subtitle="Everything You Need to Know About Phu Quoc"
                image="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1000&auto=format&fit=crop"
            />
            <div className="container section-padding">
                <div className={styles.intro}>
                    <h2>Your Essential Phu Quoc Companion</h2>
                    <p>
                        From visa requirements to photography tips, we've compiled everything you need
                        for an unforgettable tropical adventure. Click any section to explore detailed information.
                    </p>
                </div>

                <div className={styles.contentWrapper}>
                    {/* Main Guide Sections */}
                    <div className={styles.guideGrid}>
                        {guides.map((guide, index) => (
                            <div
                                key={index}
                                className={`${styles.guideCard} ${expandedIndex === index ? styles.expanded : ''}`}
                                style={{ '--card-gradient': guide.gradient }}
                            >
                                <div
                                    className={styles.cardHeader}
                                    onClick={() => toggleAccordion(index)}
                                >
                                    <div className={styles.headerLeft}>
                                        <div className={styles.emoji}>{guide.emoji}</div>
                                        <div>
                                            <h3 className={styles.cardTitle}>{guide.title}</h3>
                                            <p className={styles.cardSummary}>{guide.summary}</p>
                                        </div>
                                    </div>
                                    <ChevronDown
                                        className={`${styles.chevron} ${expandedIndex === index ? styles.rotated : ''}`}
                                        size={24}
                                    />
                                </div>

                                <div className={`${styles.cardContent} ${expandedIndex === index ? styles.show : ''}`}>
                                    <p className={styles.contentText}>{guide.content}</p>
                                    <ul className={styles.detailsList}>
                                        {guide.details.map((detail, idx) => (
                                            <li key={idx}>{detail}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Quick Facts Sidebar */}
                    <div className={styles.sidebar}>
                        <div className={styles.quickFacts}>
                            <h3>Quick Facts</h3>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Population</span>
                                <span className={styles.factValue}>~180,000</span>
                            </div>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Language</span>
                                <span className={styles.factValue}>Vietnamese</span>
                            </div>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Currency</span>
                                <span className={styles.factValue}>VND (₫)</span>
                            </div>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Time Zone</span>
                                <span className={styles.factValue}>GMT+7</span>
                            </div>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Emergency</span>
                                <span className={styles.factValue}>115 / 113</span>
                            </div>
                            <div className={styles.factItem}>
                                <span className={styles.factLabel}>Avg. Temp</span>
                                <span className={styles.factValue}>25-28°C</span>
                            </div>
                        </div>

                        <div className={styles.downloadCTA}>
                            <h4>📥 Download PDF Guide</h4>
                            <p>Get our complete travel guide offline</p>
                            <button className="btn btn-primary">Download Now</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
