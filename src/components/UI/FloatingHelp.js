"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle } from "lucide-react";
import HelpCenterPanel from "../Support/HelpCenterPanel";
import styles from "./FloatingHelp.module.css";

export default function FloatingHelp() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={styles.floatingContainer}>
            <motion.button
                className={`${styles.triggerBtn} ${isOpen ? styles.active : ""}`}
                onClick={() => setIsOpen(true)}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Help Center"
            >
                <HelpCircle size={28} />
                {!isOpen && (
                    <span className={styles.tooltip}>Help & FAQ</span>
                )}
            </motion.button>

            <HelpCenterPanel
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
            />
        </div>
    );
}
