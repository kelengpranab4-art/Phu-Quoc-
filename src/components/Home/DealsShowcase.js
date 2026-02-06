'use client';

import { useState, useRef, useEffect } from 'react';
import styles from './DealsShowcase.module.css';
import { Sparkles, Copy, Check, ChevronLeft, ChevronRight } from 'lucide-react';

const deals = [
    {
        id: 1,
        category: 'ABOUT PHU QUOC',
        title: 'Paradise is real!',
        discount: '8',
        promoCode: 'GOODMOOD',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=1000&auto=format&fit=crop',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    },
    {
        id: 2,
        category: 'FESTIVALS & EVENTS',
        title: 'Festivals and events unique to Phu Quoc',
        discount: '15',
        promoCode: 'FESTIVAL',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?q=80&w=1000&auto=format&fit=crop',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    },
    {
        id: 3,
        category: 'EXPERIENCES',
        title: 'Amazing things await you in Phu Quoc',
        discount: '20',
        promoCode: 'EXPLORE',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    },
];

const partners = [
    {
        name: 'Sun PhuQuoc',
        logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="60"%3E%3Crect fill="%23FF6B35" width="120" height="60"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold"%3ESUN%3C/text%3E%3C/svg%3E'
    },
    {
        name: 'Sunworld',
        logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="60"%3E%3Crect fill="%23F7931E" width="120" height="60"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="12" font-weight="bold"%3ESUNWORLD%3C/text%3E%3C/svg%3E'
    },
    {
        name: 'Legohut',
        logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="60"%3E%3Crect fill="%23004E89" width="120" height="60"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="14" font-weight="bold"%3ELEGOHUT%3C/text%3E%3C/svg%3E'
    },
    {
        name: 'New World',
        logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="60"%3E%3Crect fill="%231B998B" width="120" height="60"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="11" font-weight="bold"%3ENEW WORLD%3C/text%3E%3C/svg%3E'
    },
    {
        name: 'La Festa',
        logo: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="120" height="60"%3E%3Crect fill="%239B59B6" width="120" height="60"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="white" font-family="Arial" font-size="13" font-weight="bold"%3ELA FESTA%3C/text%3E%3C/svg%3E'
    },
];

export default function DealsShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [copiedCode, setCopiedCode] = useState(null);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setMousePosition({ x, y });
    };

    const handleCopyCode = (code) => {
        navigator.clipboard.writeText(code);
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 2000);
    };

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % deals.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + deals.length) % deals.length);
    };

    const activeDeal = deals[activeIndex];

    return (
        <section className={styles.dealsSection}>
            <div className={styles.container}>
                {/* Main Deal Card */}
                <div className={styles.cardWrapper}>
                    <button className={styles.navButton} onClick={prevSlide} aria-label="Previous deal">
                        <ChevronLeft size={24} />
                    </button>

                    <div
                        ref={cardRef}
                        className={styles.dealCard}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setMousePosition({ x: 0.5, y: 0.5 })}
                        style={{
                            '--mouse-x': mousePosition.x,
                            '--mouse-y': mousePosition.y,
                            '--gradient': activeDeal.gradient,
                        }}
                    >
                        {/* Background Image */}
                        <div
                            className={styles.cardBackground}
                            style={{ backgroundImage: `url(${activeDeal.image})` }}
                        />

                        {/* Gradient Overlay */}
                        <div className={styles.gradientOverlay} />

                        {/* Content */}
                        <div className={styles.cardContent}>
                            <div className={styles.categoryBadge}>
                                <Sparkles size={16} />
                                <span>{activeDeal.category}</span>
                            </div>

                            <h2 className={styles.dealTitle}>{activeDeal.title}</h2>

                            {/* Discount Badge */}
                            <div className={styles.discountBadge}>
                                <div className={styles.discountCircle}>
                                    <span className={styles.discountText}>ƯU ĐÃI</span>
                                    <span className={styles.discountNumber}>{activeDeal.discount}</span>
                                    <span className={styles.discountPercent}>%</span>
                                </div>
                                <div className={styles.particles}>
                                    {[...Array(8)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={styles.particle}
                                            style={{ '--particle-index': i }}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Promo Code */}
                            <div
                                className={`${styles.promoCode} ${copiedCode === activeDeal.promoCode ? styles.copied : ''}`}
                                onClick={() => handleCopyCode(activeDeal.promoCode)}
                            >
                                <span className={styles.promoLabel}>Nhập mã:</span>
                                <span className={styles.promoValue}>{activeDeal.promoCode}</span>
                                {copiedCode === activeDeal.promoCode ? (
                                    <Check size={18} className={styles.copyIcon} />
                                ) : (
                                    <Copy size={18} className={styles.copyIcon} />
                                )}
                            </div>
                        </div>

                        {/* 3D Tilt Effect Overlay */}
                        <div className={styles.tiltOverlay} />
                    </div>

                    <button className={styles.navButton} onClick={nextSlide} aria-label="Next deal">
                        <ChevronRight size={24} />
                    </button>
                </div>

                {/* Slide Indicators */}
                <div className={styles.indicators}>
                    {deals.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.indicator} ${index === activeIndex ? styles.active : ''}`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>

                {/* Partner Logos Marquee */}
                <div className={styles.partnersSection}>
                    <div className={styles.marquee}>
                        <div className={styles.marqueeContent}>
                            {[...partners, ...partners].map((partner, index) => (
                                <div key={index} className={styles.partnerLogo}>
                                    <img src={partner.logo} alt={partner.name} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
