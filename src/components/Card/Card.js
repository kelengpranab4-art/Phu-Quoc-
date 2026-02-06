"use client";

import React from "react";
import Link from "next/link";
import styles from "./Card.module.css";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Card({ title, description, image, href, buttonText = "Explore", onClick }) {
    const [rotate, setRotate] = React.useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const card = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - card.left;
        const y = e.clientY - card.top;
        const centerX = card.width / 2;
        const centerY = card.height / 2;
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 });
    };

    const handleClick = (e) => {
        if (onClick) {
            e.preventDefault();
            onClick();
        }
    };

    return (
        <motion.div
            className={styles.card}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX: rotate.x,
                rotateY: rotate.y,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            onClick={handleClick}
        >
            <div className={styles.imageWrapper}>
                <motion.div
                    className={styles.image}
                    style={{ backgroundImage: `url(${image})` }}
                    whileHover={{ scale: 1.15 }}
                    transition={{ duration: 0.6 }}
                ></motion.div>
                <div className={styles.overlay}></div>
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
                <div className={styles.link}>
                    {buttonText} <ArrowRight size={16} className={styles.icon} />
                </div>
            </div>
        </motion.div>
    );
}

