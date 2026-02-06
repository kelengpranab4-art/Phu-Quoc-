'use client';

import { useState, useRef } from 'react';
import styles from './CategoryNav.module.css';
import { Camera, Building2, Landmark, Church, Palmtree, Waves, Sparkles, Trophy } from 'lucide-react';

const categories = [
    { id: 1, name: 'Điểm đến yêu thích', icon: Sparkles, color: '#FF6B9D' },
    { id: 2, name: 'Nghệ thuật', icon: Camera, color: '#C084FC' },
    { id: 3, name: 'Lịch sử', icon: Landmark, color: '#60A5FA' },
    { id: 4, name: 'Kiến trúc', icon: Building2, color: '#34D399' },
    { id: 5, name: 'Văn hóa', icon: Church, color: '#FBBF24' },
    { id: 6, name: 'Giải trí & Thư giãn', icon: Waves, color: '#FB923C' },
    { id: 7, name: 'Thiên nhiên', icon: Palmtree, color: '#10B981' },
    { id: 8, name: 'Golf', icon: Trophy, color: '#EF4444' },
];

export default function CategoryNav() {
    const [activeCategory, setActiveCategory] = useState(null);
    const [ripples, setRipples] = useState([]);
    const containerRef = useRef(null);

    const handleClick = (e, categoryId) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const newRipple = {
            id: Date.now(),
            x,
            y,
            categoryId,
        };

        setRipples([...ripples, newRipple]);
        setActiveCategory(categoryId);

        setTimeout(() => {
            setRipples(ripples => ripples.filter(r => r.id !== newRipple.id));
        }, 1000);
    };

    return (
        <section className={styles.categorySection}>
            <div className={styles.container} ref={containerRef}>
                <div className={styles.categoriesGrid}>
                    {categories.map((category, index) => {
                        const Icon = category.icon;
                        return (
                            <div
                                key={category.id}
                                className={`${styles.categoryItem} ${activeCategory === category.id ? styles.active : ''}`}
                                onClick={(e) => handleClick(e, category.id)}
                                style={{
                                    '--category-color': category.color,
                                    '--animation-delay': `${index * 0.1}s`,
                                }}
                            >
                                <div className={styles.iconWrapper}>
                                    <div className={styles.iconBackground}>
                                        <div className={styles.gradientOrb}></div>
                                    </div>
                                    <Icon className={styles.icon} />

                                    {/* Particle effects */}
                                    <div className={styles.particles}>
                                        {[...Array(6)].map((_, i) => (
                                            <div
                                                key={i}
                                                className={styles.particle}
                                                style={{ '--particle-index': i }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>

                                <p className={styles.categoryName}>{category.name}</p>

                                {/* Ripple effect */}
                                {ripples
                                    .filter(r => r.categoryId === category.id)
                                    .map(ripple => (
                                        <span
                                            key={ripple.id}
                                            className={styles.ripple}
                                            style={{
                                                left: ripple.x,
                                                top: ripple.y,
                                            }}
                                        ></span>
                                    ))}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
