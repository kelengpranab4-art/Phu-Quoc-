"use client";

import { useState, useRef, useEffect } from "react";
import { Star, MapPin, Clock, Info, ShieldCheck, Share2, Heart, CheckCircle2, ArrowLeft, Zap, Sparkles, Music, Globe, Users, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import BookingCard from "../../../components/ThingsToDo/BookingCard";
import styles from "./page.module.css";

// Activity data
const activitiesData = {
    "symphony-of-the-sea": {
        id: "symphony-of-the-sea",
        title: "Symphony of the Sea Phu Quoc Tickets",
        description: "Experience Symphony of the Sea Phu Quoc – a world-class light, water & fireworks show. It's a breathtaking 'symphony of light and water,' blending music, fireworks, lasers, flyboard, and jetski performances into a spectacular display. Featuring six world champion Flyboard and Jetski performers, alongside LaserVision (Australia) – a global leader in light and laser shows. Watch in awe as spectacular effects including over 200 world-class laser effects and more than 1,000 fireworks and water effects choreographed together against the backdrop of Sunset Town.",
        image: "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-1.jpg",
        images: [
            "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-1.jpg",
            "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-2.jpg",
            "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-3.jpg",
            "https://rootytrip.com/wp-content/uploads/2024/03/symphony-of-the-sea-phu-quoc-4.jpg"
        ],
        category: "Show • Performance",
        rating: 4.9,
        reviewCount: 1500,
        reviews: [
            { user: "Anh Tuyet", comment: "Amazing show! The fireworks and flyboard performances were stunning.", rating: 5 },
            { user: "John Doe", comment: "The best light show I've seen in Vietnam. Worth every penny.", rating: 5 }
        ],
        bookings: "10k+ watched",
        similar: ["vinwonders", "sunset-sanato"],
        duration: "30-40 Minutes",
        location: "Sunset Beach, Sunset Town",
        price: 0,
        hidePrice: true,
        highlights: [
            { text: "Experience over 200 world-class laser effects Choreographed with music", icon: "Zap" },
            { text: "Be mesmerized by more than 1,000 fireworks and water effects", icon: "Sparkles" },
            { text: "Admire costumes designed by Bao Rong (Zhang Yimou's designer)", icon: "Users" },
            { text: "Enjoy fireworks choreographed by DIFF 2025 world champions", icon: "Globe" },
            { text: "Witness world champion Flyboard and Jetski performers", icon: "Music" }
        ],
        itinerary: [
            { time: "18:30", activity: "Check-in at Sunset Beach / Kiss Bridge" },
            { time: "19:20", activity: "Arrive at the show venue for best seating" },
            { time: "19:30", activity: "Pre-show activities: Street art & magic performances" },
            { time: "19:50", activity: "Main Show: Symphony of the Sea begins" },
            { time: "20:20", activity: "Grand Fireworks Finale & Show End" }
        ],
        openingHours: {
            showtime: "19:50, daily",
            duration: "30–40 minutes",
            venue: "Sunset Beach – Kiss Bridge – Sun Bavaria Gastropub, Phu Quoc",
            tip: "Arrive at least 30 minutes early to check-in and enjoy the sunset before the show begins."
        },
        included: [
            "Admission ticket for the selected zone (Standard/VIP)",
            "High-tech laser and water fountain display",
            "Fireworks and Flyboard performance",
            "On-site assistance (available upon request)",
            "Dinner combo and one drink (Dinner Show Package only)"
        ],
        notIncluded: [
            "Transportation to and from the venue",
            "Personal expenses and other optional services"
        ],
        childPolicy: {
            free: "Infants under 1m are free of charge",
            discounted: "Children 1m to 1.4m: Charged at child rate",
            full: "Adults: Over 1.4m in height"
        },
        cancellationPolicy: {
            "Over 24 hours": "80% refund",
            "Within 24 hours": "Non-refundable",
            "No-show": "Non-refundable"
        },
        weatherNotice: "In case of bad weather, the show may be rescheduled or canceled for safety reasons. Guests will receive a full refund or option to reschedule.",
        packages: [
            {
                id: "standard",
                name: "Standard Zone Tickets",
                price: 0,
                description: "Standard seating with a great view of the stage and fireworks.",
                inclusions: ["1 Ticket for Standard Zone", "Full access to the show"]
            },
            {
                id: "vip",
                name: "VIP Zone Tickets",
                price: 0,
                description: "Premium seating area with the best center view of the performances.",
                inclusions: ["1 Ticket for VIP Zone", "Premium center view", "Fast-track entry"]
            },
            {
                id: "dinner-show",
                name: "Dinner Show Package",
                price: 0,
                description: "Enjoy a gourmet dinner at Sun Bavaria Gastropub while watching the show.",
                inclusions: ["1 Show Ticket", "Full course dinner combo", "1 Soft drink or beer", "Reserved dining table"]
            }
        ]
    },
    "island-hopping": {
        id: "island-hopping",
        title: "Island Hopping Adventure",
        description: "Visit the stunning An Thoi archipelago. Snorkel in crystal clear waters and relax on secluded beaches. This tour takes you to Mong Tay, Gam Ghi, and May Rut islands. Discover pristine coral reefs teeming with colorful marine life, enjoy a delicious seafood BBQ on a private beach, and experience the raw beauty of Vietnam's last paradise.",
        image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Nature • Adventure",
        rating: 4.8,
        reviewCount: 1240,
        reviews: [
            { user: "Sarah J.", comment: "Absolutely breathtaking! The water was so clear you could see the fish from the boat.", rating: 5 },
            { user: "Mark T.", comment: "Great guide and delicious lunch on the beach. A must-do in Phu Quoc!", rating: 5 },
            { user: "Lisa M.", comment: "The snorkeling was incredible. Saw so many colorful fish and coral.", rating: 4 }
        ],
        bookings: "2k+ explored",
        similar: ["cable-car", "starfish-beach"],
        duration: "6-8 Hours",
        location: "An Thoi Port",
        price: 950000,
        included: ["Island hopping tour", "Snorkeling gear", "Seafood BBQ lunch", "English speaking guide"],
        notIncluded: ["Drinks", "Personal expenses"],
        childPolicy: {
            free: "Children under 3 years old",
            discounted: "Children 3-9 years old: 70% of adult ticket",
            full: "Children above 10 years old: Adult ticket applies"
        }
    },
    "vinwonders": {
        id: "vinwonders",
        title: "VinWonders Theme Park",
        description: "Vietnam's largest theme park featuring thrill rides, a water park, and a world-class aquarium. Perfect for families and thrill-seekers. With over 100 attractions spread across different themed zones, VinWonders offers an unforgettable day of entertainment for visitors of all ages.",
        image: "https://images.unsplash.com/photo-1605886367566-da8636b04803?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1605886367566-da8636b04803?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1513415277900-a62401e19be4?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1582730147924-d92f4da00252?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Theme Parks • Family",
        rating: 4.7,
        reviewCount: 4500,
        reviews: [
            { user: "Elena R.", comment: "The aquarium is world-class. My kids loved it!", rating: 5 },
            { user: "Tom H.", comment: "So many rides and attractions. We spent the whole day here.", rating: 4 }
        ],
        bookings: "50k+ visited",
        similar: ["night-market"],
        duration: "Full Day",
        location: "Bãi Dài, Northern Phu Quoc",
        price: 880000,
        childPolicy: {
            free: "Children under 1m",
            discounted: "Children 1m-1.4m: 660,000 VND",
            full: "Children above 1.4m: Adult ticket applies"
        }
    },
    "sunset-sanato": {
        id: "sunset-sanato",
        title: "Sunset at Sunset Sanato",
        description: "Famous for its unique art installations and breathtaking sunset views. The most Instagrammable spot in Phu Quoc. The beach features surreal sculptures, colorful structures, and the perfect backdrop for golden hour photography.",
        image: "https://images.unsplash.com/photo-1610996884635-c28f097017ba?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1610996884635-c28f097017ba?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1544919982-b61976f0ba43?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1503803548695-c2a7b4a5b875?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1476673160081-cf065607f449?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Art • Photography",
        rating: 4.6,
        reviewCount: 2100,
        reviews: [
            { user: "David L.", comment: "The sculptures are amazing against the sunset. Truly magical!", rating: 5 }
        ],
        bookings: "15k+ visited",
        similar: ["night-market"],
        duration: "2-3 Hours",
        location: "Ong Lang Beach",
        price: 100000
    },
    "night-market": {
        id: "night-market",
        title: "Duong Dong Night Market",
        description: "Dive into the culinary heart of Phu Quoc. Taste fresh seafood, coconut ice cream, and local street food in a vibrant atmosphere. The market comes alive after sunset with dozens of stalls serving grilled squid, sea urchin, and the famous Phu Quoc fish sauce.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        images: [
            "/images/generated/phu_quoc_night_market_vibrant_1770123769656.png",
            "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Food • Culture",
        rating: 4.9,
        reviewCount: 3200,
        reviews: [
            { user: "Chloe M.", comment: "Best seafood I've ever had. Try the grilled sea urchin!", rating: 5 },
            { user: "Alex K.", comment: "So many options. The coconut ice cream was amazing.", rating: 5 }
        ],
        bookings: "100k+ visited",
        similar: ["sunset-sanato"],
        duration: "2-4 Hours",
        location: "Duong Dong Town Center",
        price: 0
    },
    "cable-car": {
        id: "cable-car",
        title: "Hon Thom Cable Car",
        description: "Ride the world's longest 3-wire sea cable car for panoramic views of the turquoise ocean and coral reefs. The 25-minute journey offers breathtaking views of the An Thoi archipelago and leads to Sun World Hon Thom Nature Park.",
        image: "https://images.unsplash.com/photo-1597089542047-b987b539825b?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1597089542047-b987b539825b?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1468413253725-0d5181091126?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Sightseeing • Nature",
        rating: 4.8,
        reviewCount: 5600,
        reviews: [
            { user: "James W.", comment: "Scary but beautiful. The views are unmatched!", rating: 5 },
            { user: "Nina P.", comment: "A must-do experience. The beach at Hon Thom is gorgeous.", rating: 5 }
        ],
        bookings: "80k+ explored",
        similar: ["island-hopping"],
        duration: "Half Day",
        location: "An Thoi Town",
        price: 600000
    },
    "starfish-beach": {
        id: "starfish-beach",
        title: "Starfish Beach (Rach Vem)",
        description: "A hidden gem known for its red starfish in the shallow waters. A peaceful escape into nature. The beach features crystal-clear water so shallow you can walk far into the ocean, with starfish visible beneath your feet.",
        image: "https://images.unsplash.com/photo-1682686580950-960d1d513532?q=80&w=1000&auto=format&fit=crop",
        images: [
            "https://images.unsplash.com/photo-1682686580950-960d1d513532?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=1000&auto=format&fit=crop",
            "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?q=80&w=1000&auto=format&fit=crop"
        ],
        category: "Beach • Nature",
        rating: 4.5,
        reviewCount: 800,
        reviews: [
            { user: "Anita P.", comment: "So many starfish! Please don't pick them up.", rating: 5 },
            { user: "Ben C.", comment: "Very peaceful. Great for a morning escape.", rating: 4 }
        ],
        bookings: "5k+ visited",
        similar: ["island-hopping"],
        duration: "2-4 Hours",
        location: "North Phu Quoc",
        price: 0
    }
};


export default function ActivityPageClient({ id }) {
    const activity = activitiesData[id];
    const [activeImage, setActiveImage] = useState(0);
    const [selectedPackage, setSelectedPackage] = useState(activity?.packages?.[0]?.id || null);
    const [expandedPolicy, setExpandedPolicy] = useState(null);
    const [activeSection, setActiveSection] = useState("introduce");
    const packagesRef = useRef(null);

    const navItems = [
        { id: "introduce", label: "Introduce" },
        { id: "packages-section", label: "Ticket Prices" },
        { id: "gallery", label: "Gallery" },
        { id: "opening-hours", label: "Opening Hours" },
        { id: "booking-card", label: "How to Buy Tickets" },
        { id: "policies", label: "Services and Policies" }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map(item => document.getElementById(item.id));
            const scrollPosition = window.scrollY + 150; // Offset for sticky header

            for (const section of sections) {
                if (section && section.offsetTop <= scrollPosition && (section.offsetTop + section.offsetHeight) > scrollPosition) {
                    setActiveSection(section.id);
                }
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            const offset = 100; // Header height offset
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setActiveSection(id);
        }
    };

    const scrollToPackages = () => {
        packagesRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    if (!activity) {
        return (
            <div className={styles.notFound}>
                <h1>Activity Not Found</h1>
                <p>The activity you're looking for doesn't exist.</p>
                <Link href="/things-to-do" className="btn btn-primary">
                    Back to Things to Do
                </Link>
            </div>
        );
    }

    const galleryImages = activity.images || [activity.image];
    const similarActivities = activity.similar?.map(simId => activitiesData[simId]).filter(Boolean) || [];

    return (
        <main className={styles.page}>
            {/* Hero Section with Gallery */}
            <section id="gallery" className={styles.heroGallery}>
                <div className={styles.galleryGrid}>
                    <div className={styles.mainImage}>
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={activeImage}
                                src={galleryImages[activeImage]}
                                alt={activity.title}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className={styles.activeHeroImg}
                            />
                        </AnimatePresence>
                    </div>
                    <div className={styles.subImages}>
                        {galleryImages.slice(0, 4).map((img, i) => (
                            <div
                                key={i}
                                className={`${styles.thumbWrap} ${activeImage === i ? styles.activeThumb : ""}`}
                                onClick={() => setActiveImage(i)}
                            >
                                <img src={img} alt={`${activity.title} view ${i + 1}`} />
                            </div>
                        ))}
                        {galleryImages.length > 4 && (
                            <div className={styles.moreImages}>
                                <span>+{galleryImages.length - 4} Photos</span>
                            </div>
                        )}
                    </div>
                </div>

                <Link href="/things-to-do" className={styles.backBtn}>
                    <ArrowLeft size={20} /> Back to Activities
                </Link>

                <div className={styles.actionBtns}>
                    <button className={styles.iconBtn}><Share2 size={20} /></button>
                    <button className={styles.iconBtn}><Heart size={20} /></button>
                </div>
            </section>

            {/* Sticky Navigation */}
            <div className={styles.stickyNav}>
                <div className="container">
                    <div className={styles.navScroll}>
                        {navItems.map((item, index) => (
                            <div
                                key={index}
                                className={`${styles.navItem} ${activeSection === item.id ? styles.activeNavItem : ""}`}
                                onClick={() => scrollToSection(item.id)}
                            >
                                {item.label}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container">
                <div className={styles.contentLayout}>
                    <div className={styles.mainContent}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <p className={styles.category}>{activity.category}</p>
                            <h1 className={styles.title}>{activity.title}</h1>

                            <div className={styles.metaStrip}>
                                <div className={styles.ratingBox}>
                                    <Star size={18} fill="#FFB800" color="#FFB800" />
                                    <span className={styles.ratingValue}>{activity.rating}</span>
                                    <span className={styles.reviews}>({activity.reviewCount} reviews)</span>
                                </div>
                                <span className={styles.divider}>•</span>
                                <span className={styles.bookings}>
                                    <CheckCircle2 size={16} /> {activity.bookings}
                                </span>
                            </div>

                            <div className={styles.quickTags}>
                                <div className={styles.tag}><Clock size={16} /> {activity.duration}</div>
                                <div className={styles.tag}><MapPin size={16} /> {activity.location}</div>
                            </div>
                        </motion.div>

                        <hr className={styles.hr} />

                        <motion.section
                            id="introduce"
                            className={styles.section}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            <h2 className={styles.secTitle}>About This Experience</h2>
                            <p className={styles.secText}>{activity.description}</p>
                        </motion.section>

                        <hr className={styles.hr} />

                        {/* Section: Highlights */}
                        {activity.highlights && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            >
                                <h2 className={styles.secTitle}>Experience Highlights</h2>
                                <div className={styles.highlightsGrid}>
                                    {activity.highlights.map((item, i) => {
                                        const IconComponent = {
                                            Zap, Sparkles, Users, Globe, Music, CheckCircle2
                                        }[item.icon || "CheckCircle2"];

                                        return (
                                            <div key={i} className={styles.highlightItem}>
                                                <div className={styles.highlightIcon}>
                                                    <IconComponent size={24} />
                                                </div>
                                                <span>{item.text}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.section>
                        )}

                        {activity.highlights && <hr className={styles.hr} />}

                        {/* Section: Service Packages Cards */}
                        {activity.packages && (
                            <motion.section
                                ref={packagesRef}
                                id="packages-section"
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            >
                                <h2 className={styles.secTitle}>Service Packages</h2>
                                <div className={styles.packageGrid}>
                                    {activity.packages.map((pkg, i) => (
                                        <div
                                            key={pkg.id}
                                            className={`${styles.packageCard} ${selectedPackage === pkg.id ? styles.selectedPackage : ""}`}
                                            onClick={() => setSelectedPackage(pkg.id)}
                                        >
                                            <div className={styles.packageBadge}>Option {i + 1}</div>
                                            {selectedPackage === pkg.id && (
                                                <div className={styles.checkBadge}><CheckCircle2 size={16} /> Selected</div>
                                            )}
                                            <h3>{pkg.name}</h3>
                                            <p>{pkg.description}</p>
                                            {pkg.inclusions && (
                                                <ul className={styles.packageInclusions}>
                                                    {pkg.inclusions.map((inc, j) => (
                                                        <li key={j}><CheckCircle2 size={14} /> {inc}</li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {activity.packages && <hr className={styles.hr} />}

                        {/* Section: Itinerary Timeline */}
                        {activity.itinerary && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.1 }}
                            >
                                <h2 className={styles.secTitle}>Show Schedule</h2>
                                <div className={styles.itineraryTimeline}>
                                    {activity.itinerary.map((step, i) => (
                                        <div key={i} className={styles.timelineStep}>
                                            <div className={styles.timeLabel}>{step.time}</div>
                                            <div className={styles.timelineNode}>
                                                <div className={styles.nodeDot} />
                                                {i !== activity.itinerary.length - 1 && <div className={styles.nodeLine} />}
                                            </div>
                                            <div className={styles.activityLabel}>{step.activity}</div>
                                        </div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        {activity.itinerary && <hr className={styles.hr} />}

                        <hr className={styles.hr} />

                        {/* Section: Opening Hours */}
                        {activity.openingHours && (
                            <motion.section
                                id="opening-hours"
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.15 }}
                            >
                                <h2 className={styles.secTitle}>Location & Timing</h2>
                                <ul className={styles.infoList}>
                                    <li><Clock size={18} /> <strong>Showtime:</strong> {activity.openingHours.showtime}</li>
                                    <li><Clock size={18} /> <strong>Duration:</strong> {activity.openingHours.duration}</li>
                                    <li><MapPin size={18} /> <strong>Venue:</strong> {activity.openingHours.venue}</li>
                                    {activity.openingHours.tip && (
                                        <li className={styles.tipItem}><Info size={18} /> <strong>Tip:</strong> {activity.openingHours.tip}</li>
                                    )}
                                </ul>
                            </motion.section>
                        )}

                        {activity.openingHours && <hr className={styles.hr} />}

                        {/* Section: What's Included */}
                        {(activity.included || activity.notIncluded) && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.18 }}
                            >
                                <h2 className={styles.secTitle}>What to Expect</h2>
                                <div className={styles.expectGrid}>
                                    {activity.included && (
                                        <div className={styles.expectBlock}>
                                            <h3 className={styles.expectTitle}>✓ What's Included</h3>
                                            <ul className={styles.checkList}>
                                                {activity.included.map((item, i) => (
                                                    <li key={i}><CheckCircle2 size={16} /> {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {activity.notIncluded && (
                                        <div className={styles.expectBlock}>
                                            <h3 className={styles.expectTitle}>✗ Not Included</h3>
                                            <ul className={styles.xList}>
                                                {activity.notIncluded.map((item, i) => (
                                                    <li key={i}><span className={styles.xIcon}>×</span> {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </motion.section>
                        )}

                        {(activity.included || activity.notIncluded) && <hr className={styles.hr} />}

                        {/* Section: Policies Accordion */}
                        {(activity.childPolicy || activity.cancellationPolicy) && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <h2 id="policies" className={styles.secTitle}>Policies & More</h2>
                                <div className={styles.accordionContainer}>
                                    <div
                                        className={`${styles.accordionItem} ${expandedPolicy === 'child' ? styles.expanded : ''}`}
                                        onClick={() => setExpandedPolicy(expandedPolicy === 'child' ? null : 'child')}
                                    >
                                        <div className={styles.accordionHeader}>
                                            <h3>👶 Child Policy</h3>
                                            {expandedPolicy === 'child' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                        {expandedPolicy === 'child' && (
                                            <motion.div
                                                className={styles.accordionContent}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                            >
                                                <ul>
                                                    <li><strong>Free:</strong> {activity.childPolicy.free}</li>
                                                    <li><strong>Discount:</strong> {activity.childPolicy.discounted}</li>
                                                    <li><strong>Full:</strong> {activity.childPolicy.full}</li>
                                                </ul>
                                            </motion.div>
                                        )}
                                    </div>

                                    <div
                                        className={`${styles.accordionItem} ${expandedPolicy === 'cancel' ? styles.expanded : ''}`}
                                        onClick={() => setExpandedPolicy(expandedPolicy === 'cancel' ? null : 'cancel')}
                                    >
                                        <div className={styles.accordionHeader}>
                                            <h3>🔄 Cancellation</h3>
                                            {expandedPolicy === 'cancel' ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                        {expandedPolicy === 'cancel' && (
                                            <motion.div
                                                className={styles.accordionContent}
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                            >
                                                <ul>
                                                    {Object.entries(activity.cancellationPolicy).map(([key, val]) => (
                                                        <li key={key}><strong>{key}:</strong> {val}</li>
                                                    ))}
                                                </ul>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
                                {activity.weatherNotice && (
                                    <div className={styles.weatherNotice}>
                                        <Info size={18} />
                                        <p>{activity.weatherNotice}</p>
                                    </div>
                                )}
                            </motion.section>
                        )}

                        {(activity.childPolicy || activity.cancellationPolicy) && <hr className={styles.hr} />}

                        {activity.reviews && activity.reviews.length > 0 && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.25 }}
                            >
                                <h2 className={styles.secTitle}>What Visitors Say</h2>
                                <div className={styles.reviewsGrid}>
                                    {activity.reviews.map((rev, i) => (
                                        <div key={i} className={styles.reviewCard}>
                                            <div className={styles.revHead}>
                                                <span className={styles.revUser}>{rev.user}</span>
                                                <div className={styles.revStars}>
                                                    {Array(rev.rating).fill(0).map((_, j) => (
                                                        <Star key={j} size={14} fill="#FFB800" color="#FFB800" />
                                                    ))}
                                                </div>
                                            </div>
                                            <p className={styles.revComment}>"{rev.comment}"</p>
                                        </div>
                                    ))}
                                </div>
                            </motion.section>
                        )}

                        <hr className={styles.hr} />

                        {similarActivities.length > 0 && (
                            <motion.section
                                className={styles.section}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                <h2 className={styles.secTitle}>You May Also Like</h2>
                                <div className={styles.similarGrid}>
                                    {similarActivities.map((sim) => (
                                        <Link
                                            key={sim.id}
                                            href={`/things-to-do/${sim.id}`}
                                            className={styles.simCard}
                                        >
                                            <div className={styles.simImg} style={{ backgroundImage: `url(${sim.image})` }} />
                                            <div className={styles.simContent}>
                                                <h3>{sim.title}</h3>
                                                <div className={styles.simMeta}>
                                                    <Star size={12} fill="#FFB800" color="#FFB800" />
                                                    <span>{sim.rating}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </motion.section>
                        )}
                    </div>

                    <aside className={styles.sidebar}>
                        <BookingCard
                            id="booking-card"
                            activity={activity}
                            externalSelectedPackage={selectedPackage}
                            onPackageChange={setSelectedPackage}
                            onBook={(data) => alert("Booking functionality coming soon!")}
                            onAdvise={(data) => alert("An advisor will contact you!")}
                        />

                        <div className={styles.trustSignals}>
                            <div className={styles.trustItem}>
                                <ShieldCheck size={20} />
                                <div>
                                    <h4>Official Agent</h4>
                                    <p>Verified SunGroup Partner</p>
                                </div>
                            </div>
                            <div className={styles.trustItem}>
                                <CheckCircle2 size={20} />
                                <div>
                                    <h4>Best Price Policy</h4>
                                    <p>Exclusive official offers</p>
                                </div>
                            </div>
                            <div className={styles.trustItem}>
                                <Clock size={20} />
                                <div>
                                    <h4>Quick Issuance</h4>
                                    <p>Flexible return & support</p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main >
    );
}
