"use client";

import { SlidersHorizontal } from "lucide-react";
import styles from "./FilterButton.module.css";

export default function FilterButton({ onClick, filterCount = 0 }) {
    return (
        <button className={styles.filterBtn} onClick={onClick}>
            <SlidersHorizontal size={20} />
            <span>Filters</span>
            {filterCount > 0 && (
                <span className={styles.badge}>{filterCount}</span>
            )}
        </button>
    );
}
