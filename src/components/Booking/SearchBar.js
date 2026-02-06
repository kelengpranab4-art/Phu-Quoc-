"use client";

import { useState, useEffect, useRef } from "react";
import { Search, MapPin, X } from "lucide-react";
import styles from "./SearchBar.module.css";
import { motion, AnimatePresence } from "framer-motion";

const suggestions = {
    destinations: ["Duong Dong Town", "An Thoi Port", "Bai Sao Beach", "Ganh Dau Cape", "Ham Ninh Village"],
    activities: ["VinWonders Theme Park", "Cable Car to Hon Thom", "Island Hopping Tour", "Night Market Food Tour", "Sunset Snorkeling"]
};

export default function SearchBar() {
    const [searchQuery, setSearchQuery] = useState("");
    const [destination, setDestination] = useState("");
    const [activeInput, setActiveInput] = useState(null); // 'destination' or 'activity'
    const [filteredSuggestions, setFilteredSuggestions] = useState([]);

    const searchRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (searchRef.current && !searchRef.current.contains(e.target)) {
                setActiveInput(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        if (!activeInput) {
            setFilteredSuggestions([]);
            return;
        }

        const list = activeInput === 'destination' ? suggestions.destinations : suggestions.activities;
        const query = activeInput === 'destination' ? destination : searchQuery;

        if (!query) {
            setFilteredSuggestions(list);
        } else {
            setFilteredSuggestions(
                list.filter(item => item.toLowerCase().includes(query.toLowerCase()))
            );
        }
    }, [destination, searchQuery, activeInput]);

    const handleSearch = (e) => {
        e.preventDefault();
        console.log("Searching for:", { searchQuery, destination });
        setActiveInput(null);
    };

    const selectSuggestion = (value) => {
        if (activeInput === 'destination') {
            setDestination(value);
        } else {
            setSearchQuery(value);
        }
        setActiveInput(null);
    };

    const handleQuickLink = (link) => {
        setSearchQuery(link);
        // Focus search query if needed or just set it
    };

    return (
        <section className={styles.section}>
            <div className="container">
                <motion.div
                    ref={searchRef}
                    className={styles.searchContainer}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h2 className={styles.title}>Find Your Next Adventure</h2>
                    <form onSubmit={handleSearch} className={styles.searchForm}>
                        <div className={styles.inputGroup}>
                            <MapPin className={styles.icon} size={20} />
                            <input
                                type="text"
                                placeholder="Where do you want to go?"
                                value={destination}
                                onFocus={() => setActiveInput('destination')}
                                onChange={(e) => setDestination(e.target.value)}
                                className={styles.input}
                            />
                            {activeInput === 'destination' && (
                                <div className={styles.suggestions}>
                                    {filteredSuggestions.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className={styles.suggestionItem}
                                            onClick={() => selectSuggestion(item)}
                                        >
                                            <MapPin size={14} />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className={styles.inputGroup}>
                            <Search className={styles.icon} size={20} />
                            <input
                                type="text"
                                placeholder="Search activities, attractions..."
                                value={searchQuery}
                                onFocus={() => setActiveInput('activity')}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={styles.input}
                            />
                            {activeInput === 'activity' && (
                                <div className={styles.suggestions}>
                                    {filteredSuggestions.map((item, idx) => (
                                        <div
                                            key={idx}
                                            className={styles.suggestionItem}
                                            onClick={() => selectSuggestion(item)}
                                        >
                                            <Search size={14} />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <motion.button
                            type="submit"
                            className={styles.searchBtn}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Search
                        </motion.button>
                    </form>

                    <div className={styles.quickLinks}>
                        <span className={styles.quickLinksLabel}>Popular:</span>
                        <button type="button" className={styles.quickLink} onClick={() => handleQuickLink("VinWonders")}>VinWonders</button>
                        <button type="button" className={styles.quickLink} onClick={() => handleQuickLink("Island Hopping")}>Island Hopping</button>
                        <button type="button" className={styles.quickLink} onClick={() => handleQuickLink("Cable Car")}>Cable Car</button>
                        <button type="button" className={styles.quickLink} onClick={() => handleQuickLink("Night Market")}>Night Market</button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
