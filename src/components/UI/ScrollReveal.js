"use client";

import { motion } from "framer-motion";

export default function ScrollReveal({ children, delay = 0, className = "" }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }} // smooth easeOutQuint like helper
            className={className}
        >
            {children}
        </motion.div>
    );
}
