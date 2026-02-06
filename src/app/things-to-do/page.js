"use client";

import { useState } from "react";
import Link from "next/link";
import HeroSub from "../../components/HeroSub/HeroSub";
import FeaturedActivities from "../../components/ThingsToDo/FeaturedActivities";
import CategoryFilter from "../../components/ThingsToDo/CategoryFilter";
import FeaturedArticles from "../../components/ThingsToDo/FeaturedArticles";
import FilterSidebar from "../../components/Filters/FilterSidebar";
import FilterButton from "../../components/Filters/FilterButton";
import SidebarFilters from "../../components/ThingsToDo/SidebarFilters";
import ActivityCard from "../../components/ThingsToDo/ActivityCard";
import styles from "./page.module.css";

const activities = [
    {
        id: "symphony-of-the-sea",
        title: "Symphony of the Sea Phu Quoc Tickets",
        description: "Experience Symphony of the Sea Phu Quoc – a world-class light, water & fireworks show. A breathtaking 'symphony of light and water.'",
        image: "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-1.jpg",
        href: "/things-to-do/symphony-of-the-sea",
        category: "Show • Performance",
        rating: 4.9,
        reviewCount: 1500,
        price: 0,
        hidePrice: true,
        duration: "30-40 mins",
        features: [
            "World-class laser effects",
            "Fireworks choreography",
            "Flyboard & Jetski stunts"
        ],
        isHot: true
    },
    {
        id: "island-hopping",
        title: "Island Hopping Adventure",
        description: "Visit the stunning An Thoi archipelago. Snorkel in crystal clear waters and relax on secluded beaches. Experience the pristine beauty of Phu Quoc's southern islands with professional guides.",
        image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/island-hopping",
        category: "Water Sports",
        rating: 4.8,
        reviewCount: 1240,
        price: 1200000,
        originalPrice: 1500000,
        currency: "VND",
        duration: "Full day",
        features: [
            "Visit 3 pristine islands",
            "Snorkeling equipment included",
            "BBQ lunch on the beach"
        ],
        isHot: true,

        // Booking system data
        packages: [
            {
                id: "standard",
                name: "Standard Tour",
                price: 1200000,
                originalPrice: 1500000,
                description: "Group tour with speedboat transfer"
            },
            {
                id: "premium",
                name: "Premium Private Tour",
                price: 2500000,
                originalPrice: 3000000,
                description: "Private boat, personal guide, premium lunch"
            },
            {
                id: "vip",
                name: "VIP Luxury Experience",
                price: 4000000,
                originalPrice: 5000000,
                description: "Luxury yacht, gourmet dining, photographer included"
            }
        ],

        openingHours: {
            showtime: "8:00 AM - 4:00 PM daily",
            duration: "8 hours (Full day)",
            venue: "An Thoi Archipelago",
            tip: "Arrive at meeting point 15 minutes early"
        },

        included: [
            "Speedboat/yacht transfer",
            "Professional tour guide",
            "Snorkeling equipment",
            "BBQ seafood lunch",
            "Fresh fruits and drinks",
            "Life jackets and safety equipment",
            "Travel insurance"
        ],

        notIncluded: [
            "Hotel pickup/drop-off",
            "Personal expenses",
            "Underwater camera rental",
            "Additional water activities"
        ],

        childPolicy: {
            free: "Under 1m height",
            discounted: "1m-1.4m (50% off)",
            full: "Above 1.4m (full price)"
        },

        cancellationPolicy: {
            "48h+": "Full refund",
            "24-48h": "50% refund",
            "within24h": "Non-refundable",
            "noShow": "No refund"
        },

        weatherNotice: "Tour may be rescheduled or canceled due to bad weather conditions. Full refund or reschedule option available.",

        howToBuy: [
            "Select your preferred date and package",
            "Choose number of guests (adults/children)",
            "Click 'Book Now' to proceed to payment",
            "Receive e-voucher via email within 24 hours",
            "Show QR code at meeting point on tour day"
        ]
    },
    {
        id: "vinwonders",
        title: "VinWonders Theme Park",
        description: "Vietnam's largest theme park featuring thrill rides, a water park, and a world-class aquarium.",
        image: "https://images.unsplash.com/photo-1605886367566-da8636b04803?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/vinwonders",
        category: "Theme Park",
        rating: 4.7,
        reviewCount: 4500,
        price: 35,
        duration: "Full day",
        features: [
            "All-day access to rides",
            "Water park included",
            "Aquarium entry"
        ],
        isHot: true
    },
    {
        id: "sunset-sanato",
        title: "Sunset at Sunset Sanato",
        description: "Famous for its unique art installations and breathtaking sunset views. The perfect photo opportunity.",
        image: "https://images.unsplash.com/photo-1610996884635-c28f097017ba?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/sunset-sanato",
        category: "Sightseeing",
        rating: 4.6,
        reviewCount: 2100,
        price: 15,
        duration: "2-3 hours",
        features: [
            "Stunning sunset views",
            "Instagram-worthy spots",
            "Art installations"
        ]
    },
    {
        id: "night-market",
        title: "Duong Dong Night Market",
        description: "Dive into the culinary heart of Phu Quoc. Taste fresh seafood, coconut ice cream, and local street food.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/night-market",
        category: "Food Tour",
        rating: 4.9,
        reviewCount: 3200,
        price: 25,
        duration: "3-4 hours",
        features: [
            "Local food guide",
            "5+ food tastings",
            "Fresh seafood experience"
        ]
    },
    {
        id: "cable-car",
        title: "Hon Thom Cable Car",
        description: "Ride the world's longest 3-wire sea cable car for panoramic views of the turquoise ocean and islands.",
        image: "https://images.unsplash.com/photo-1597089542047-b987b539825b?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/cable-car",
        category: "Adventure",
        rating: 4.8,
        reviewCount: 5600,
        price: 30,
        originalPrice: 40,
        duration: "Half day",
        features: [
            "Round-trip cable car",
            "Beach access",
            "Panoramic ocean views"
        ]
    },
    {
        id: "starfish-beach",
        title: "Starfish Beach (Rach Vem)",
        description: "A hidden gem known for its red starfish in the shallow waters. A peaceful escape into nature.",
        image: "https://images.unsplash.com/photo-1682686580950-960d1d513532?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/starfish-beach",
        category: "Nature",
        rating: 4.5,
        reviewCount: 800,
        price: 20,
        duration: "Half day",
        features: [
            "See red starfish",
            "Swimming & relaxation",
            "Photo opportunities"
        ]
    },
    {
        id: "snorkeling-tour",
        title: "Snorkeling & Diving Tour",
        description: "Explore vibrant coral reefs and marine life in the crystal-clear waters around Phu Quoc.",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/snorkeling",
        category: "Water Sports",
        rating: 4.7,
        reviewCount: 1850,
        price: 55,
        originalPrice: 75,
        duration: "Full day",
        features: [
            "Professional diving instructor",
            "All equipment provided",
            "Underwater photography"
        ],
        isHot: true
    },
    {
        id: "fishing-village",
        title: "Traditional Fishing Village Tour",
        description: "Experience authentic local life and learn about traditional fishing methods from local fishermen.",
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/fishing-village",
        category: "Cultural",
        rating: 4.6,
        reviewCount: 920,
        price: 28,
        duration: "Half day",
        features: [
            "Visit local fishing village",
            "Learn traditional methods",
            "Fresh seafood lunch"
        ]
    },
    {
        id: "pepper-farm",
        title: "Phu Quoc Pepper Farm Tour",
        description: "Discover why Phu Quoc pepper is world-famous. Tour organic farms and taste fresh pepper products.",
        image: "https://images.unsplash.com/photo-1587411768941-1c0d0f4b0b0f?q=80&w=1000&auto=format&fit=crop",
        href: "/things-to-do/pepper-farm",
        category: "Cultural",
        rating: 4.4,
        reviewCount: 650,
        price: 18,
        duration: "2-3 hours",
        features: [
            "Organic pepper farm tour",
            "Tasting session",
            "Buy fresh pepper"
        ]
    }
];

export default function ThingsToDo() {
    const [activeCategory, setActiveCategory] = useState("all");
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [sidebarFilters, setSidebarFilters] = useState({ tickets: [], areas: [] });
    const [filters, setFilters] = useState({
        priceRange: [0, 200],
        rating: 0,
        duration: [],
        activityType: [],
        instantConfirmation: false
    });

    const handleFilterChange = (newFilters) => {
        setFilters(newFilters);
    };

    const handleSidebarFilterChange = (newFilters) => {
        setSidebarFilters(newFilters);
    };

    const activeFilterCount =
        (filters.rating > 0 ? 1 : 0) +
        filters.activityType.length +
        filters.duration.length +
        (filters.instantConfirmation ? 1 : 0);

    const filteredActivities = activeCategory === "all"
        ? activities
        : activities.filter(activity => activity.category === activeCategory);

    return (
        <main>
            <HeroSub
                title="Thinking of What To Do?"
                subtitle="Adventures Await"
                image="https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2560&auto=format&fit=crop"
            />

            <FeaturedActivities />

            <CategoryFilter
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            <FilterSidebar
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                onFilterChange={handleFilterChange}
            />

            <div className="container section-padding">
                <div className={styles.contentWrapper}>
                    {/* Sidebar Filters */}
                    <aside className={styles.sidebarColumn}>
                        <SidebarFilters onFilterChange={handleSidebarFilterChange} />
                    </aside>

                    {/* Main Content */}
                    <div className={styles.mainColumn}>
                        <div className={styles.filterRow}>
                            <FilterButton
                                onClick={() => setIsFilterOpen(true)}
                                filterCount={activeFilterCount}
                            />
                            <p className={styles.resultCount}>
                                {filteredActivities.length} activities found
                            </p>
                        </div>

                        <div className={styles.grid}>
                            {filteredActivities.map((activity) => (
                                <ActivityCard key={activity.id} {...activity} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <FeaturedArticles />
        </main>
    );
}
