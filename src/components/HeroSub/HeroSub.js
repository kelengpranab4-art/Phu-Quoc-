import styles from "./HeroSub.module.css";

export default function HeroSub({ title, subtitle, image }) {
    return (
        <section className={styles.hero} style={{ backgroundImage: `url(${image})` }}>
            <div className={styles.overlay}></div>
            <div className={styles.content}>
                <h5 className={styles.subtitle}>{subtitle}</h5>
                <h1 className={styles.title}>{title}</h1>
            </div>
        </section>
    );
}
