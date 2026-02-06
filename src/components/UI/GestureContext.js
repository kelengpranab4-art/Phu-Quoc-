"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const GestureContext = createContext({
    isTracking: false,
    setIsTracking: () => { },
    lastGesture: null,
    setLastGesture: () => { },
    gestureState: 'idle' // idle, tracking, activating
});

export function GestureProvider({ children }) {
    const [isTracking, setIsTracking] = useState(false);
    const [lastGesture, setLastGesture] = useState(null);
    const [gestureState, setGestureState] = useState('idle');

    // Global gesture event listener
    useEffect(() => {
        const handleGesture = (e) => {
            const { gesture } = e.detail;
            setLastGesture(gesture);

            // Handle global actions
            if (gesture === 'scroll_up') {
                window.scrollBy({ top: -300, behavior: 'smooth' });
            } else if (gesture === 'scroll_down') {
                window.scrollBy({ top: 300, behavior: 'smooth' });
            } else if (gesture === 'swipe_left') {
                window.history.back();
            } else if (gesture === 'swipe_right') {
                window.history.forward();
            }

            // Auto-clear gesture after 1s
            setTimeout(() => setLastGesture(null), 1000);
        };

        window.addEventListener('hand-gesture', handleGesture);
        return () => window.removeEventListener('hand-gesture', handleGesture);
    }, []);

    return (
        <GestureContext.Provider value={{
            isTracking,
            setIsTracking,
            lastGesture,
            setLastGesture,
            gestureState,
            setGestureState
        }}>
            {children}
        </GestureContext.Provider>
    );
}

export const useGestures = () => useContext(GestureContext);
