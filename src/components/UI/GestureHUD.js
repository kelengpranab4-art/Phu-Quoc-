"use client";

import { useRef, useState, useEffect } from "react";
import { useGestures } from "./GestureContext";
import { useHandTracker } from "../../hooks/useHandTracker";
import { Camera, CameraOff, Hand, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Cpu } from "lucide-react";
import styles from "./GestureHUD.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function GestureHUD() {
    const { isTracking, setIsTracking, lastGesture, setGestureState } = useGestures();
    const canvasRef = useRef(null);
    const [scrollPos, setScrollPos] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPos(Math.round(window.scrollY));
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const { startTracking, stopTracking } = useHandTracker((gesture) => {
        console.log("Gesture detected:", gesture);
    }, canvasRef);

    const toggleTracking = async () => {
        if (isTracking) {
            stopTracking();
            setIsTracking(false);
            setGestureState('idle');
        } else {
            try {
                setGestureState('activating');
                await startTracking();
                setIsTracking(true);
                setGestureState('tracking');
            } catch (err) {
                console.error("Camera access failed:", err);
                setGestureState('idle');
            }
        }
    };

    return (
        <div className={styles.hudContainer}>
            {/* Control Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={toggleTracking}
                className={`${styles.toggleBtn} hologram-glass ${isTracking ? styles.active : ''}`}
            >
                {isTracking ? <Camera size={24} /> : <CameraOff size={24} />}
                <span className={styles.toolTip}>
                    {isTracking ? 'Disable AI Navigation' : 'Enable Hand Gestures'}
                </span>
            </motion.button>

            {/* Gesture Status HUD */}
            <AnimatePresence>
                {isTracking && (
                    <motion.div
                        initial={{ opacity: 0, x: 100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className={`${styles.statusDisplay} hologram-glass`}
                    >
                        <div className={styles.canvasWrapper}>
                            <canvas ref={canvasRef} className={styles.landmarkCanvas} width="150" height="110" />
                            <div className={styles.canvasOverlay}></div>
                        </div>

                        <div className={styles.header}>
                            <Hand size={16} className={styles.aiIcon} />
                            <span>SMART NAVIGATION</span>
                        </div>

                        <div className={styles.gestureIndicator}>
                            {lastGesture === 'scroll_up' ? (
                                <motion.div animate={{ y: -5 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}>
                                    <ArrowUp className={styles.activeIcon} />
                                </motion.div>
                            ) : lastGesture === 'scroll_down' ? (
                                <motion.div animate={{ y: 5 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}>
                                    <ArrowDown className={styles.activeIcon} />
                                </motion.div>
                            ) : lastGesture === 'swipe_left' ? (
                                <motion.div animate={{ x: -5 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}>
                                    <ArrowLeft className={styles.activeIcon} />
                                </motion.div>
                            ) : lastGesture === 'swipe_right' ? (
                                <motion.div animate={{ x: 5 }} transition={{ repeat: Infinity, duration: 1, repeatType: "reverse" }}>
                                    <ArrowRight className={styles.activeIcon} />
                                </motion.div>
                            ) : (
                                <Hand className={styles.idleIcon} />
                            )}
                        </div>

                        <div className={styles.dataReadout}>
                            <div className={styles.dataLabel}>LIVE_SCROLL: {scrollPos}px</div>
                        </div>

                        <div className={styles.footer}>
                            <span>WAVE HAND TO NAVIGATE</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
