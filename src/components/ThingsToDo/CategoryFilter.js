"use client";

import { useState } from "react";
import { Palette, Landmark, Users, TreePine, Trophy, Sparkles } from "lucide-react";
import styles from "./CategoryFilter.module.css";
import { motion } from "framer-motion";

const categories = [
    { id: "all", name: "All Activities", icon: Sparkles },
    { id: "art", name: "Art & Culture", icon: Palette },
    { id: "history", name: "History", icon: Landmark },
    { id: "nature", name: "Nature", icon: TreePine },
    { id: "entertainment", name: "Entertainment", icon: Users },
    { id: "golf", name: "Golf", icon: Trophy }
];

export default function CategoryFilter({ activeCategory, onCategoryChange }) {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.filterContainer}>
                    {categories.map((category) => {
                        const Icon = category.icon;
                        const isActive = activeCategory === category.id;

                        return (
                            <motion.button
                                key={category.id}
                                className={`${styles.filterBtn} ${isActive ? styles.active : ''}`}
                                onClick={() => onCategoryChange(category.id)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Icon size={20} />
                                <span>{category.name}</span>
                            </motion.button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
