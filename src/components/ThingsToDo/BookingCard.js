"use client";

import React from "react";
import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Users, DollarSign } from "lucide-react";
import styles from "./BookingCard.module.css";

export default function BookingCard({ id, activity, onBook, onAdvise, externalSelectedPackage, onPackageChange }) {
    const [selectedDate, setSelectedDate] = useState("");
    const internalSelectedPackage = useState(activity.packages?.[0]?.id || "")[0];
    const selectedPackage = externalSelectedPackage !== undefined ? externalSelectedPackage : internalSelectedPackage;
    const setSelectedPackage = onPackageChange || (() => { });

    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);

    // Get selected package details
    const currentPackage = activity.packages?.find(p => p.id === selectedPackage) || activity.packages?.[0];

    // Calculate total price
    const adultPrice = currentPackage?.price || activity.price || 0;
    const childPrice = adultPrice * 0.5; // 50% discount for children
    const totalPrice = (adults * adultPrice) + (children * childPrice);
    const originalTotal = (adults * (currentPackage?.originalPrice || activity.originalPrice || adultPrice)) +
        (children * (currentPackage?.originalPrice || activity.originalPrice || adultPrice) * 0.5);

    const handleIncrement = (type) => {
        if (type === "adults") {
            setAdults(prev => Math.min(prev + 1, 20));
        } else {
            setChildren(prev => Math.min(prev + 1, 20));
        }
    };

    const handleDecrement = (type) => {
        if (type === "adults") {
            setAdults(prev => Math.max(prev - 1, 1));
        } else {
            setChildren(prev => Math.max(prev - 1, 0));
        }
    };

    const handleBookNow = () => {
        onBook?.({
            date: selectedDate,
            package: currentPackage,
            adults,
            children,
            totalPrice
        });
    };

    const handleAdvise = () => {
        onAdvise?.({
            activity: activity.title,
            package: currentPackage?.name
        });
    };

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];

    return (
        <div id={id} className={styles.bookingCard}>

            <div className={styles.formSection}>
                {/* Date Picker */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>
                        <Calendar size={16} />
                        Select Date
                    </label>
                    <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={today}
                        className={styles.dateInput}
                        required
                    />
                </div>

                {/* Package Selector */}
                {activity.packages && activity.packages.length > 1 && (
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>
                            <DollarSign size={16} />
                            Service Package
                        </label>
                        <select
                            value={selectedPackage}
                            onChange={(e) => setSelectedPackage(e.target.value)}
                            className={styles.select}
                        >
                            {activity.packages.map((pkg) => (
                                <option key={pkg.id} value={pkg.id}>
                                    {pkg.name}
                                </option>
                            ))}
                        </select>
                        {currentPackage?.description && (
                            <p className={styles.packageDesc}>{currentPackage.description}</p>
                        )}
                    </div>
                )}

                {/* Guest Counter */}
                <div className={styles.inputGroup}>
                    <label className={styles.label}>
                        <Users size={16} />
                        Guests
                    </label>

                    <div className={styles.counterRow}>
                        <span className={styles.counterLabel}>Adults</span>
                        <div className={styles.counter}>
                            <button
                                type="button"
                                onClick={() => handleDecrement("adults")}
                                className={styles.counterBtn}
                                disabled={adults <= 1}
                            >
                                −
                            </button>
                            <span className={styles.counterValue}>{adults}</span>
                            <button
                                type="button"
                                onClick={() => handleIncrement("adults")}
                                className={styles.counterBtn}
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className={styles.counterRow}>
                        <span className={styles.counterLabel}>
                            Children
                            <span className={styles.ageNote}>(1m-1.4m)</span>
                        </span>
                        <div className={styles.counter}>
                            <button
                                type="button"
                                onClick={() => handleDecrement("children")}
                                className={styles.counterBtn}
                                disabled={children <= 0}
                            >
                                −
                            </button>
                            <span className={styles.counterValue}>{children}</span>
                            <button
                                type="button"
                                onClick={() => handleIncrement("children")}
                                className={styles.counterBtn}
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>


                {/* Action Buttons */}
                <div className={styles.actions}>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleBookNow}
                        className={styles.bookBtn}
                        disabled={!selectedDate}
                    >
                        Book Now
                    </motion.button>
                    <button
                        onClick={handleAdvise}
                        className={styles.adviseBtn}
                    >
                        Need Advice?
                    </button>
                </div>

                <p className={styles.note}>
                    (*) Please select a date to proceed
                </p>
            </div>
        </div>
    );
}
