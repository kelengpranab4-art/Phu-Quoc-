"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, MapPin, Clock, Info, ShieldCheck, Share2, Heart, CheckCircle2, ArrowRight, DollarSign, Zap } from "lucide-react";
import BookingCard from "./BookingCard";
import styles from "./ActivityDetail.module.css";

export default function ActivityDetail({ activity, allActivities, onClose, onActivityClick }) {
    if (!activity) return null;

    const galleryImages = activity.images || [activity.image];

    // Get similar activities based on IDs
    const similarActivities = allActivities?.filter(a =>
        activity.similar?.includes(a.id)
    ) || [];

    const handleBook = (bookingData) => {
        console.log("Booking data:", bookingData);
        // TODO: Implement actual booking logic
        alert(`Booking ${activity.title} for ${bookingData.adults} adults and ${bookingData.children} children on ${bookingData.date}`);
    };

    const handleAdvise = (data) => {
        console.log("Advise request:", data);
        // TODO: Implement contact/advise logic
        alert("Our team will contact you shortly!");
    };

    return (
        <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.div
                className={styles.modal}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
                {/* Header Actions */}
                <div className={styles.headerActions}>
                    <button onClick={onClose} className={styles.closeBtn} aria-label="Close">
                        <X size={24} />
                    </button>
                    <div className={styles.topRightActions}>
                        <button className={styles.iconBtn}><Share2 size={20} /></button>
                        <button className={styles.iconBtn}><Heart size={20} /></button>
                    </div>
                </div>

                <div className={styles.scrollContent}>
                    <div className={styles.mainLayout}>
                        {/* Main Content Column */}
                        <div className={styles.contentColumn}>
                            {/* Image Gallery Grid */}
                            <div className={styles.galleryGrid}>
                                <div className={styles.mainImage}>
                                    <img src={galleryImages[0]} alt={activity.title} />
                                </div>
                                <div className={styles.subImages}>
                                    {galleryImages.slice(1, 5).map((img, i) => (
                                        <div key={i} className={styles.thumbWrap}>
                                            <img src={img} alt={`${activity.title} view ${i + 2}`} />
                                            {i === 3 && galleryImages.length > 5 && (
                                                <div className={styles.moreOverlay}>
                                                    <span>+{galleryImages.length - 5} photos</span>
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                    {galleryImages.length < 5 && Array(4 - (galleryImages.length - 1)).fill(0).map((_, i) => (
                                        <div key={`filler-${i}`} className={styles.thumbWrap}>
                                            <div className={styles.placeholderIcon}><Info size={24} /></div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Activity Header Info */}
                            <div className={styles.infoHead}>
                                <p className={styles.categoryPath}>{activity.category || "Tours • Experiences"}</p>
                                <h1 className={styles.title}>{activity.title}</h1>

                                <div className={styles.metaStrip}>
                                    <div className={styles.ratingBox}>
                                        <Star size={16} fill="#FFB800" color="#FFB800" />
                                        <span className={styles.ratingValue}>{activity.rating || "4.8"}</span>
                                        <span className={styles.reviews}>({activity.reviewCount || activity.reviews || "1.2k"} reviews)</span>
                                    </div>
                                    <span className={styles.divider}>•</span>
                                    <span className={styles.bookings}>{activity.bookings || "5k+ explored"}</span>
                                </div>

                                <div className={styles.quickTags}>
                                    <div className={styles.tag}><Clock size={16} /> 4 - 8 Hours</div>
                                    <div className={styles.tag}><MapPin size={16} /> Various Locations</div>
                                    <div className={styles.tag}><CheckCircle2 size={16} /> Eco-Certified</div>
                                </div>
                            </div>

                            <hr className={styles.hr} />

                            {/* Section: Opening Hours */}
                            {activity.openingHours && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>Opening Hours</h2>
                                    <ul className={styles.infoList}>
                                        <li><Clock size={18} /> <strong>Showtime:</strong> {activity.openingHours.showtime}</li>
                                        <li><Clock size={18} /> <strong>Duration:</strong> {activity.openingHours.duration}</li>
                                        <li><MapPin size={18} /> <strong>Venue:</strong> {activity.openingHours.venue}</li>
                                        {activity.openingHours.tip && (
                                            <li className={styles.tipItem}><Info size={18} /> <strong>Tip:</strong> {activity.openingHours.tip}</li>
                                        )}
                                    </ul>
                                </section>
                            )}

                            {activity.openingHours && <hr className={styles.hr} />}

                            {/* Section: How to Buy */}
                            {activity.howToBuy && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>How to Buy Tickets</h2>
                                    <ol className={styles.stepsList}>
                                        {activity.howToBuy.map((step, i) => (
                                            <li key={i}>{step}</li>
                                        ))}
                                    </ol>
                                </section>
                            )}

                            {activity.howToBuy && <hr className={styles.hr} />}

                            {/* Section: What's Included/Not Included */}
                            {(activity.included || activity.notIncluded) && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>What to Expect</h2>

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
                                            <h3 className={styles.expectTitle}>✗ What's Not Included</h3>
                                            <ul className={styles.xList}>
                                                {activity.notIncluded.map((item, i) => (
                                                    <li key={i}><X size={16} /> {item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </section>
                            )}

                            {(activity.included || activity.notIncluded) && <hr className={styles.hr} />}

                            {/* Section: Policies */}
                            {(activity.childPolicy || activity.cancellationPolicy || activity.weatherNotice) && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>Policies</h2>

                                    {activity.childPolicy && (
                                        <div className={styles.policyCard}>
                                            <h3 className={styles.policyTitle}>👶 Child Policy</h3>
                                            <ul className={styles.policyList}>
                                                <li><strong>Free:</strong> {activity.childPolicy.free}</li>
                                                <li><strong>50% Discount:</strong> {activity.childPolicy.discounted}</li>
                                                <li><strong>Full Price:</strong> {activity.childPolicy.full}</li>
                                            </ul>
                                        </div>
                                    )}

                                    {activity.cancellationPolicy && (
                                        <div className={styles.policyCard}>
                                            <h3 className={styles.policyTitle}>🔄 Cancellation Policy</h3>
                                            <ul className={styles.policyList}>
                                                {Object.entries(activity.cancellationPolicy).map(([key, value]) => (
                                                    <li key={key}><strong>{key}:</strong> {value}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {activity.weatherNotice && (
                                        <div className={styles.weatherNotice}>
                                            <Info size={18} />
                                            <p>{activity.weatherNotice}</p>
                                        </div>
                                    )}
                                </section>
                            )}

                            <hr className={styles.hr} />

                            {/* Section: Overview */}
                            <section className={styles.section}>
                                <h2 className={styles.secTitle}>Overview</h2>
                                <p className={styles.secText}>
                                    {activity.description}
                                </p>
                            </section>

                            <hr className={styles.hr} />

                            {/* Section: Reviews */}
                            {activity.reviews && activity.reviews.length > 0 && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>Visitor Reviews</h2>
                                    <div className={styles.reviewsGrid}>
                                        {activity.reviews.map((rev, i) => (
                                            <div key={i} className={styles.reviewCard}>
                                                <div className={styles.revHead}>
                                                    <span className={styles.revUser}>{rev.user}</span>
                                                    <div className={styles.revStars}>
                                                        {Array(rev.rating).fill(0).map((_, j) => (
                                                            <Star key={j} size={12} fill="#FFB800" color="#FFB800" />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className={styles.revComment}>"{rev.comment}"</p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            <hr className={styles.hr} />

                            {/* Section: Similar Activities */}
                            {similarActivities.length > 0 && (
                                <section className={styles.section}>
                                    <h2 className={styles.secTitle}>Similar Experiences</h2>
                                    <div className={styles.similarGrid}>
                                        {similarActivities.map((sim, i) => (
                                            <div
                                                key={i}
                                                className={styles.simCard}
                                                onClick={() => onActivityClick(sim)}
                                            >
                                                <div className={styles.simImg} style={{ backgroundImage: `url(${sim.image})` }} />
                                                <div className={styles.simContent}>
                                                    <h3>{sim.title}</h3>
                                                    <div className={styles.simMeta}>
                                                        <Star size={12} fill="#FFB800" color="#FFB800" />
                                                        <span>{sim.rating}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>

                        {/* Sidebar Booking Column */}
                        <aside className={styles.sidebarColumn}>
                            <BookingCard
                                activity={activity}
                                onBook={handleBook}
                                onAdvise={handleAdvise}
                            />

                            <div className={styles.trustBadges}>
                                <div className={styles.trustBadge}>
                                    <ShieldCheck size={18} />
                                    <div>
                                        <strong>Official Agent</strong>
                                        <p>Verified partner</p>
                                    </div>
                                </div>
                                <div className={styles.trustBadge}>
                                    <DollarSign size={18} />
                                    <div>
                                        <strong>Best Price</strong>
                                        <p>Guaranteed lowest</p>
                                    </div>
                                </div>
                                <div className={styles.trustBadge}>
                                    <Zap size={18} />
                                    <div>
                                        <strong>Instant Confirm</strong>
                                        <p>Quick e-voucher</p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </motion.div>
        </motion.div >
    );
}
