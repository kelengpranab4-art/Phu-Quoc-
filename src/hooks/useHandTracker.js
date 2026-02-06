"use client";

import { useEffect, useRef, useCallback } from "react";

export function useHandTracker(onGesture, canvasRef) {
    const videoRef = useRef(null);
    const handsRef = useRef(null);
    const cameraRef = useRef(null);
    const lastYRef = useRef(null);
    const lastXRef = useRef(null);
    const lastGestureTimeRef = useRef(0);

    const onResults = useCallback((results, drawingUtils, mpHands) => {
        if (canvasRef?.current) {
            const canvasCtx = canvasRef.current.getContext("2d");
            canvasCtx.save();
            canvasCtx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

            if (results.multiHandLandmarks) {
                for (const landmarks of results.multiHandLandmarks) {
                    drawingUtils.drawConnectors(canvasCtx, landmarks, mpHands.HAND_CONNECTIONS, { color: '#00d2ff', lineWidth: 2 });
                    drawingUtils.drawLandmarks(canvasCtx, landmarks, { color: '#24ff70', lineWidth: 1, radius: 2 });
                }
            }
            canvasCtx.restore();
        }

        if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) return;

        const landmarks = results.multiHandLandmarks[0];
        const indexTip = landmarks[8];
        const currentY = indexTip.y;
        const currentX = indexTip.x;

        const now = Date.now();
        if (now - lastGestureTimeRef.current < 600) return; // Slightly longer debounce for swipes

        if (lastYRef.current !== null && lastXRef.current !== null) {
            const diffY = currentY - lastYRef.current;
            const diffX = currentX - lastXRef.current;

            // Detect Vertical Scroll
            if (Math.abs(diffY) > Math.abs(diffX)) {
                if (diffY > 0.15) {
                    onGesture('scroll_down');
                    window.dispatchEvent(new CustomEvent('hand-gesture', { detail: { gesture: 'scroll_down' } }));
                    lastGestureTimeRef.current = now;
                } else if (diffY < -0.15) {
                    onGesture('scroll_up');
                    window.dispatchEvent(new CustomEvent('hand-gesture', { detail: { gesture: 'scroll_up' } }));
                    lastGestureTimeRef.current = now;
                }
            }
            // Detect Horizontal Swipe
            else if (Math.abs(diffX) > 0.2) {
                if (diffX > 0.2) {
                    // Note: MediaPipe X is 0 (left) to 1 (right) from camera perspective
                    // If we want "Swipe Left" to go back, we need to check direction
                    onGesture('swipe_right');
                    window.dispatchEvent(new CustomEvent('hand-gesture', { detail: { gesture: 'swipe_right' } }));
                    lastGestureTimeRef.current = now;
                } else if (diffX < -0.2) {
                    onGesture('swipe_left');
                    window.dispatchEvent(new CustomEvent('hand-gesture', { detail: { gesture: 'swipe_left' } }));
                    lastGestureTimeRef.current = now;
                }
            }
        }

        lastYRef.current = currentY;
        lastXRef.current = currentX;
    }, [onGesture, canvasRef]);

    const startTracking = async () => {
        if (typeof window === "undefined") return;

        // Dynamic imports for browser-only modules
        const [mpHands, mpCamera, drawingUtils] = await Promise.all([
            import("@mediapipe/hands"),
            import("@mediapipe/camera_utils"),
            import("@mediapipe/drawing_utils")
        ]);

        if (!videoRef.current) {
            videoRef.current = document.createElement("video");
            videoRef.current.style.display = "none";
            document.body.appendChild(videoRef.current);
        }

        const hands = new mpHands.Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        hands.setOptions({
            maxNumHands: 1,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5,
        });

        hands.onResults((results) => onResults(results, drawingUtils, mpHands));
        handsRef.current = hands;

        const camera = new mpCamera.Camera(videoRef.current, {
            onFrame: async () => {
                if (videoRef.current && videoRef.current.videoWidth > 0 && videoRef.current.videoHeight > 0) {
                    try {
                        await hands.send({ image: videoRef.current });
                    } catch (error) {
                        console.error('Hand tracking error:', error);
                    }
                }
            },
            width: 640,
            height: 480,
        });

        camera.start();
        cameraRef.current = camera;
    };

    const stopTracking = () => {
        if (cameraRef.current) cameraRef.current.stop();
        if (handsRef.current) handsRef.current.close();
        if (videoRef.current) {
            const stream = videoRef.current.srcObject;
            if (stream) {
                const tracks = stream.getTracks();
                tracks.forEach(track => track.stop());
            }
            videoRef.current.remove();
            videoRef.current = null;
        }
    };

    return { startTracking, stopTracking };
}
