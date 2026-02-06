"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import styles from "./Newsletter.module.css";
import { motion } from "framer-motion";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState("idle"); // idle, loading, success

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email) return;

        setStatus("loading");
        // Simulate API call
        setTimeout(() => {
            setStatus("success");
            setEmail("");
        }, 1500);
    };

    return (
        <section className={`${styles.newsletterSection}`}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className={`${styles.newsletterBox} premium-glass`}
                >
                    <div className={styles.content}>
                        <h2 className={styles.title}>Join Our Travel Inner Circle</h2>
                        <p className={styles.subtitle}>
                            Get secret deals, hidden gem guides, and tropical inspiration delivered to your inbox.
                        </p>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Your Email Address"
                            className={styles.input}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button
                            type="submit"
                            className={`btn btn-primary ${styles.btn}`}
                            disabled={status === "loading" || status === "success"}
                        >
                            {status === "loading" ? "Joining..." : status === "success" ? "You're In!" : (
                                <>
                                    Subscribe <Send size={18} style={{ marginLeft: '8px' }} />
                                </>
                            )}
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
