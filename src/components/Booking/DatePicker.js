"use client";

import { useState, useRef, useEffect } from "react";
import { Calendar as CalendarIcon, Users, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./DatePicker.module.css";

export default function DatePicker() {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState(null);
    const [guests, setGuests] = useState({ adults: 2, children: 0 });
    const containerRef = useRef(null);

    // Get current month details
    const [currentMonth, setCurrentMonth] = useState(new Date());

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (containerRef.current && !containerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const daysInMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const firstDayOfMonth = (date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const handleDateSelect = (day) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        setSelectedDate(date);
        setIsOpen(false); // Auto-close on selection
    };

    const updateGuests = (type, increment) => {
        setGuests(prev => ({
            ...prev,
            [type]: Math.max(type === 'adults' ? 1 : 0, prev[type] + (increment ? 1 : -1))
        }));
    };

    const formatDate = (date) => {
        if (!date) return "Select Date";
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    };

    const renderCalendar = () => {
        const days = [];
        const totalDays = daysInMonth(currentMonth);
        const startDay = firstDayOfMonth(currentMonth);

        // Blank days for previous month
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`empty-${i}`} className={styles.emptyDay} />);
        }

        // Current month days
        for (let day = 1; day <= totalDays; day++) {
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const isToday = new Date().toDateString() === date.toDateString();
            const isSelected = selectedDate?.toDateString() === date.toDateString();
            const isPast = date < new Date().setHours(0, 0, 0, 0);

            days.push(
                <button
                    key={day}
                    disabled={isPast}
                    className={`${styles.day} ${isSelected ? styles.selected : ""} ${isToday ? styles.today : ""} ${isPast ? styles.past : ""}`}
                    onClick={() => handleDateSelect(day)}
                >
                    {day}
                </button>
            );
        }

        return days;
    };

    return (
        <div className={styles.container} ref={containerRef}>
            <div className={styles.inputsRow}>
                <div className={styles.inputBox} onClick={() => setIsOpen('date')}>
                    <CalendarIcon size={20} className={styles.icon} />
                    <div className={styles.text}>
                        <span>Travel Date</span>
                        <strong>{formatDate(selectedDate)}</strong>
                    </div>
                </div>

                <div className={styles.divider} />

                <div className={styles.inputBox} onClick={() => setIsOpen('guests')}>
                    <Users size={20} className={styles.icon} />
                    <div className={styles.text}>
                        <span>Guests</span>
                        <strong>
                            {guests.adults} Adults, {guests.children} {guests.children === 1 ? 'Child' : 'Children'}
                        </strong>
                    </div>
                </div>

                <button className={styles.checkBtn}>Check Availability</button>
            </div>

            <AnimatePresence>
                {isOpen === 'date' && (
                    <motion.div
                        className={`${styles.dropdown} ${styles.dateDropdown}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <div className={styles.calendarHeader}>
                            <button onClick={handlePrevMonth}><ChevronLeft size={20} /></button>
                            <h3>{currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
                            <button onClick={handleNextMonth}><ChevronRight size={20} /></button>
                        </div>
                        <div className={styles.weekdays}>
                            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <span key={d}>{d}</span>)}
                        </div>
                        <div className={styles.calendarGrid}>
                            {renderCalendar()}
                        </div>
                        <div className={styles.dropdownFooter}>
                            <button onClick={() => setIsOpen(false)} className={styles.doneBtn}>Done</button>
                        </div>
                    </motion.div>
                )}

                {isOpen === 'guests' && (
                    <motion.div
                        className={`${styles.dropdown} ${styles.guestDropdown}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                    >
                        <div className={styles.counterRow}>
                            <div className={styles.counterInfo}>
                                <strong>Adults</strong>
                                <span>Ages 13+</span>
                            </div>
                            <div className={styles.counterControls}>
                                <button onClick={() => updateGuests('adults', false)}>-</button>
                                <span>{guests.adults}</span>
                                <button onClick={() => updateGuests('adults', true)}>+</button>
                            </div>
                        </div>
                        <div className={styles.counterRow}>
                            <div className={styles.counterInfo}>
                                <strong>Children</strong>
                                <span>Ages 2-12</span>
                            </div>
                            <div className={styles.counterControls}>
                                <button onClick={() => updateGuests('children', false)}>-</button>
                                <span>{guests.children}</span>
                                <button onClick={() => updateGuests('children', true)}>+</button>
                            </div>
                        </div>
                        <div className={styles.dropdownFooter}>
                            <button onClick={() => setIsOpen(false)} className={styles.doneBtn}>Done</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
