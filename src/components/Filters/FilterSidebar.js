"use client";

import { useState } from "react";
import { SlidersHorizontal, X, Star, Clock, DollarSign, Filter } from "lucide-react";
import styles from "./FilterSidebar.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function FilterSidebar({ isOpen, onClose, onFilterChange }) {
    const [filters, setFilters] = useState({
        priceRange: [0, 200],
        rating: 0,
        duration: [],
        activityType: [],
        instantConfirmation: false
    });

    const activityTypes = [
        "Theme Parks",
        "Island Tours",
        "Water Sports",
        "Cultural Tours",
        "Food & Dining",
        "Nature & Wildlife",
        "Adventure Sports"
    ];

    const durations = [
        "Less than 2 hours",
        "2-4 hours",
        "4-8 hours",
        "Full day (8+ hours)",
        "Multi-day"
    ];

    const handlePriceChange = (e, index) => {
        const newRange = [...filters.priceRange];
        newRange[index] = parseInt(e.target.value);
        const newFilters = { ...filters, priceRange: newRange };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleRatingChange = (rating) => {
        const newFilters = { ...filters, rating };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleTypeToggle = (type) => {
        const newTypes = filters.activityType.includes(type)
            ? filters.activityType.filter(t => t !== type)
            : [...filters.activityType, type];
        const newFilters = { ...filters, activityType: newTypes };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleDurationToggle = (duration) => {
        const newDurations = filters.duration.includes(duration)
            ? filters.duration.filter(d => d !== duration)
            : [...filters.duration, duration];
        const newFilters = { ...filters, duration: newDurations };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const handleInstantToggle = () => {
        const newFilters = { ...filters, instantConfirmation: !filters.instantConfirmation };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const clearFilters = () => {
        const defaultFilters = {
            priceRange: [0, 200],
            rating: 0,
            duration: [],
            activityType: [],
            instantConfirmation: false
        };
        setFilters(defaultFilters);
        onFilterChange(defaultFilters);
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            className={styles.overlay}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={onClose}
                        />
                        <motion.div
                            className={styles.sidebar}
                            initial={{ x: -300 }}
                            animate={{ x: 0 }}
                            exit={{ x: -300 }}
                            transition={{ type: "spring", damping: 25 }}
                        >
                            <div className={styles.header}>
                                <div className={styles.titleRow}>
                                    <SlidersHorizontal size={24} />
                                    <h3>Filters</h3>
                                </div>
                                <button className={styles.closeBtn} onClick={onClose}>
                                    <X size={24} />
                                </button>
                            </div>

                            <div className={styles.content}>
                                {/* Price Range */}
                                <div className={styles.filterSection}>
                                    <h4 className={styles.sectionTitle}>
                                        <DollarSign size={18} />
                                        Price Range
                                    </h4>
                                    <div className={styles.priceDisplay}>
                                        US$ {filters.priceRange[0]} - US$ {filters.priceRange[1]}
                                    </div>
                                    <div className={styles.rangeInputs}>
                                        <input
                                            type="range"
                                            min="0"
                                            max="200"
                                            value={filters.priceRange[0]}
                                            onChange={(e) => handlePriceChange(e, 0)}
                                            className={styles.rangeSlider}
                                        />
                                        <input
                                            type="range"
                                            min="0"
                                            max="200"
                                            value={filters.priceRange[1]}
                                            onChange={(e) => handlePriceChange(e, 1)}
                                            className={styles.rangeSlider}
                                        />
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className={styles.filterSection}>
                                    <h4 className={styles.sectionTitle}>
                                        <Star size={18} />
                                        Minimum Rating
                                    </h4>
                                    <div className={styles.ratingOptions}>
                                        {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                                            <button
                                                key={rating}
                                                className={`${styles.ratingBtn} ${filters.rating === rating ? styles.active : ''}`}
                                                onClick={() => handleRatingChange(rating)}
                                            >
                                                <Star size={14} fill="#FFB800" color="#FFB800" />
                                                {rating}+
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Activity Type */}
                                <div className={styles.filterSection}>
                                    <h4 className={styles.sectionTitle}>
                                        <Filter size={18} />
                                        Activity Type
                                    </h4>
                                    <div className={styles.checkboxList}>
                                        {activityTypes.map((type) => (
                                            <label key={type} className={styles.checkbox}>
                                                <input
                                                    type="checkbox"
                                                    checked={filters.activityType.includes(type)}
                                                    onChange={() => handleTypeToggle(type)}
                                                />
                                                <span>{type}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Duration */}
                                <div className={styles.filterSection}>
                                    <h4 className={styles.sectionTitle}>
                                        <Clock size={18} />
                                        Duration
                                    </h4>
                                    <div className={styles.checkboxList}>
                                        {durations.map((duration) => (
                                            <label key={duration} className={styles.checkbox}>
                                                <input
                                                    type="checkbox"
                                                    checked={filters.duration.includes(duration)}
                                                    onChange={() => handleDurationToggle(duration)}
                                                />
                                                <span>{duration}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Instant Confirmation */}
                                <div className={styles.filterSection}>
                                    <label className={styles.toggleLabel}>
                                        <input
                                            type="checkbox"
                                            checked={filters.instantConfirmation}
                                            onChange={handleInstantToggle}
                                        />
                                        <span>Instant Confirmation Only</span>
                                    </label>
                                </div>
                            </div>

                            <div className={styles.footer}>
                                <button className={styles.clearBtn} onClick={clearFilters}>
                                    Clear All
                                </button>
                                <button className={styles.applyBtn} onClick={onClose}>
                                    Apply Filters
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
