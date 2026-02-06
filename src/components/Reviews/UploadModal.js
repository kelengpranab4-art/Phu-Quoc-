"use client";

import { useState } from "react";
import { X, Upload, Link as LinkIcon } from "lucide-react";
import styles from "./UploadModal.module.css";
import { motion, AnimatePresence } from "framer-motion";

export default function UploadModal({ isOpen, onClose }) {
    const [formData, setFormData] = useState({
        name: "",
        location: "",
        story: "",
        reelLink: "",
        media: null
    });
    const [preview, setPreview] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadType, setUploadType] = useState("file"); // "file" or "link"

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({ ...formData, media: file });
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const validateReelLink = (url) => {
        // Validate Instagram, TikTok, YouTube Shorts, or other reel links
        const patterns = [
            /instagram\.com\/reel\//,
            /instagram\.com\/p\//,
            /tiktok\.com\/@.*\/video\//,
            /youtube\.com\/shorts\//,
            /youtu\.be\//
        ];
        return patterns.some(pattern => pattern.test(url));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate that either file or reel link is provided
        if (uploadType === "link" && !formData.reelLink) {
            alert("Please provide a reel link");
            return;
        }

        if (uploadType === "link" && !validateReelLink(formData.reelLink)) {
            alert("Please provide a valid reel link (Instagram, TikTok, or YouTube Shorts)");
            return;
        }

        setIsSubmitting(true);

        // Simulate upload (in production, this would send to your backend/Sanity)
        await new Promise(resolve => setTimeout(resolve, 1500));

        console.log("Form submitted:", formData);
        alert("Thank you for sharing your story! It will be reviewed and published soon.");

        // Reset form
        setFormData({ name: "", location: "", story: "", reelLink: "", media: null });
        setPreview(null);
        setIsSubmitting(false);
        setUploadType("file");
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        className={styles.overlay}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                    />
                    <motion.div
                        className={styles.modal}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    >
                        <div className={styles.header}>
                            <h2 className={styles.title}>Share Your Story</h2>
                            <button className={styles.closeBtn} onClick={onClose}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name">Your Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Enter your name"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="location">Location *</label>
                                <input
                                    type="text"
                                    id="location"
                                    required
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                    placeholder="e.g., Singapore, USA, Vietnam"
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="story">Your Story *</label>
                                <textarea
                                    id="story"
                                    required
                                    rows="4"
                                    value={formData.story}
                                    onChange={(e) => setFormData({ ...formData, story: e.target.value })}
                                    placeholder="Share your favorite memory from Phu Quoc..."
                                />
                            </div>

                            {/* Upload Type Toggle */}
                            <div className={styles.uploadTypeToggle}>
                                <button
                                    type="button"
                                    className={uploadType === "file" ? styles.activeToggle : ""}
                                    onClick={() => setUploadType("file")}
                                >
                                    Upload File
                                </button>
                                <button
                                    type="button"
                                    className={uploadType === "link" ? styles.activeToggle : ""}
                                    onClick={() => setUploadType("link")}
                                >
                                    Reel Link
                                </button>
                            </div>

                            {uploadType === "file" ? (
                                <div className={styles.formGroup}>
                                    <label>Upload Photo/Video *</label>
                                    <div className={styles.uploadArea}>
                                        <input
                                            type="file"
                                            id="media"
                                            accept="image/*,video/*"
                                            onChange={handleFileChange}
                                            className={styles.fileInput}
                                            required={uploadType === "file"}
                                        />
                                        <label htmlFor="media" className={styles.uploadLabel}>
                                            {preview ? (
                                                <div className={styles.preview}>
                                                    {formData.media?.type?.startsWith('video') ? (
                                                        <video src={preview} className={styles.previewMedia} />
                                                    ) : (
                                                        <img src={preview} alt="Preview" className={styles.previewMedia} />
                                                    )}
                                                </div>
                                            ) : (
                                                <>
                                                    <Upload size={40} />
                                                    <p>Click to upload image or video</p>
                                                    <span className={styles.uploadHint}>Max size: 10MB</span>
                                                </>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            ) : (
                                <div className={styles.formGroup}>
                                    <label htmlFor="reelLink">
                                        <LinkIcon size={16} style={{ display: 'inline', marginRight: '8px' }} />
                                        Reel Link (Instagram, TikTok, YouTube Shorts) *
                                    </label>
                                    <input
                                        type="url"
                                        id="reelLink"
                                        required={uploadType === "link"}
                                        value={formData.reelLink}
                                        onChange={(e) => setFormData({ ...formData, reelLink: e.target.value })}
                                        placeholder="https://instagram.com/reel/..."
                                        className={styles.linkInput}
                                    />
                                    <span className={styles.uploadHint}>
                                        Paste your Instagram Reel, TikTok, or YouTube Shorts link
                                    </span>
                                </div>
                            )}
                        </form>

                        <div className={styles.actions}>
                            <button
                                type="button"
                                onClick={onClose}
                                className={`${styles.btn} ${styles.btnSecondary}`}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={(e) => {
                                    const form = document.querySelector('form');
                                    if (form) {
                                        const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
                                        form.dispatchEvent(submitEvent);
                                    }
                                }}
                                disabled={isSubmitting}
                                className={`${styles.btn} ${styles.btnPrimary}`}
                            >
                                {isSubmitting ? "Submitting..." : "Submit Story"}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
