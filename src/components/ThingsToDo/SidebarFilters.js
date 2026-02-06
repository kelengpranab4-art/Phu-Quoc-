"use client";

import { useState } from "react";
import styles from "./SidebarFilters.module.css";

export default function SidebarFilters({ onFilterChange }) {
    const [showMoreTickets, setShowMoreTickets] = useState(false);
    const [showMoreAreas, setShowMoreAreas] = useState(false);
    const [selectedTickets, setSelectedTickets] = useState([]);
    const [selectedAreas, setSelectedAreas] = useState([]);

    const ticketTypes = [
        "Island Hopping",
        "Theme Park",
        "Sightseeing",
        "Food Tour",
        "Adventure",
        "Nature",
        "Water Sports",
        "Cultural"
    ];

    const areas = [
        "An Thoi",
        "Duong Dong",
        "Sunset Beach",
        "Ham Ninh",
        "Rach Vem",
        "Cua Lap Beach",
        "Cua Can Beach",
        "Khem Beach"
    ];

    const visibleTickets = showMoreTickets ? ticketTypes : ticketTypes.slice(0, 5);
    const visibleAreas = showMoreAreas ? areas : areas.slice(0, 5);

    const handleTicketChange = (ticket) => {
        const newSelected = selectedTickets.includes(ticket)
            ? selectedTickets.filter(t => t !== ticket)
            : [...selectedTickets, ticket];
        setSelectedTickets(newSelected);
        onFilterChange?.({ tickets: newSelected, areas: selectedAreas });
    };

    const handleAreaChange = (area) => {
        const newSelected = selectedAreas.includes(area)
            ? selectedAreas.filter(a => a !== area)
            : [...selectedAreas, area];
        setSelectedAreas(newSelected);
        onFilterChange?.({ tickets: selectedTickets, areas: newSelected });
    };

    return (
        <div className={styles.sidebar}>
            <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Ticket type</h3>
                <div className={styles.filterList}>
                    {visibleTickets.map((ticket) => (
                        <label key={ticket} className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={selectedTickets.includes(ticket)}
                                onChange={() => handleTicketChange(ticket)}
                                className={styles.checkbox}
                            />
                            <span>{ticket}</span>
                        </label>
                    ))}
                </div>
                {ticketTypes.length > 5 && (
                    <button
                        className={styles.readMore}
                        onClick={() => setShowMoreTickets(!showMoreTickets)}
                    >
                        {showMoreTickets ? "Show less" : "Read more"}
                    </button>
                )}
            </div>

            <div className={styles.divider}></div>

            <div className={styles.filterSection}>
                <h3 className={styles.filterTitle}>Area</h3>
                <div className={styles.filterList}>
                    {visibleAreas.map((area) => (
                        <label key={area} className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={selectedAreas.includes(area)}
                                onChange={() => handleAreaChange(area)}
                                className={styles.checkbox}
                            />
                            <span>{area}</span>
                        </label>
                    ))}
                </div>
                {areas.length > 5 && (
                    <button
                        className={styles.readMore}
                        onClick={() => setShowMoreAreas(!showMoreAreas)}
                    >
                        {showMoreAreas ? "Show less" : "Read more"}
                    </button>
                )}
            </div>
        </div>
    );
}
