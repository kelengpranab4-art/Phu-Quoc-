import styles from "./Skeleton.module.css";

export default function Skeleton({ width, height, borderRadius = "4px", className = "" }) {
    return (
        <div
            className={`${styles.skeleton} ${className}`}
            style={{
                width: width || "100%",
                height: height || "20px",
                borderRadius: borderRadius
            }}
        />
    );
}

export function SkeletonCard() {
    return (
        <div className={styles.skeletonCard}>
            <Skeleton height="200px" borderRadius="15px 15px 0 0" />
            <div style={{ padding: '20px' }}>
                <Skeleton width="40%" height="15px" className={styles.mb} />
                <Skeleton width="90%" height="25px" className={styles.mb} />
                <Skeleton width="100%" height="60px" />
            </div>
        </div>
    );
}
