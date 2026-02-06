"use client";

import styles from "./ReelCard.module.css";
import Image from "next/image";
import { Play } from "lucide-react";

export default function ReelCard({ user, media, comment, location }) {
    return (
        <div className={styles.card}>
            <Image
                src={media}
                alt={`Review by ${user}`}
                fill
                className={styles.media}
                sizes="(max-width: 768px) 100vw, 300px"
            />
            <div className={styles.overlay}></div>

            <div className={styles.playBtn}>
                <Play size={16} fill="white" />
            </div>

            <div className={styles.content}>
                <div className={styles.user}>
                    <Image
                        src={`https://ui-avatars.com/api/?name=${user}&background=random`}
                        alt={user}
                        width={40}
                        height={40}
                        className={styles.avatar}
                    />
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>{user}</span>
                        <span className={styles.userLocation}>{location}</span>
                    </div>
                </div>
                <p className={styles.comment}>"{comment}"</p>
            </div>
        </div>
    );
}
