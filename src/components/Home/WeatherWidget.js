"use client";

import { useState, useEffect } from "react";
import { Sun, Cloud, CloudRain, Wind, Thermometer, Droplets } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./WeatherWidget.module.css";

export default function WeatherWidget() {
    const [weather, setWeather] = useState({
        temp: 29,
        condition: "Sunny",
        humidity: 65,
        wind: 12,
        bestTime: "Nov - Apr",
        icon: <Sun size={32} className={styles.yellow} />
    });

    // In a real app, you would fetch from a weather API here
    // For now, we'll use slightly randomized mock data for realism
    useEffect(() => {
        const interval = setInterval(() => {
            setWeather(prev => ({
                ...prev,
                temp: 28 + Math.floor(Math.random() * 4)
            }));
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className={`section-padding ${styles.weatherSection}`}>
            <div className="container">
                <motion.div
                    className={styles.widgetCard}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div className={styles.mainInfo}>
                        <div className={styles.location}>
                            <span className="text-gold">Currently in</span>
                            <h2>Phu Quoc Island</h2>
                        </div>
                        <div className={styles.tempBox}>
                            {weather.icon}
                            <div className={styles.temp}>
                                {weather.temp}<span>°C</span>
                            </div>
                            <span className={styles.condition}>{weather.condition}</span>
                        </div>
                    </div>

                    <div className={styles.detailsGrid}>
                        <div className={styles.detailItem}>
                            <Droplets size={20} />
                            <div className={styles.detailText}>
                                <span>Humidity</span>
                                <strong>{weather.humidity}%</strong>
                            </div>
                        </div>
                        <div className={styles.detailItem}>
                            <Wind size={20} />
                            <div className={styles.detailText}>
                                <span>Wind</span>
                                <strong>{weather.wind} km/h</strong>
                            </div>
                        </div>
                        <div className={styles.detailItem}>
                            <Sun size={20} />
                            <div className={styles.detailText}>
                                <span>Best Time to Visit</span>
                                <strong>{weather.bestTime}</strong>
                            </div>
                        </div>
                    </div>

                    <div className={styles.tip}>
                        <p><strong>Pro Tip:</strong> Dry season (Nov–Apr) offers the clearest waters for snorkeling!</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
