import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerContainer}`}>
                <div className={styles.column}>
                    <h3 className={styles.branding}>Phu Quoc <span className={styles.brandSpan}>for you</span></h3>
                    <p className={styles.description}>
                        Your trusted guide to Phu Quoc Island. We specialize in premium tours,
                        unique experiences, and making your tropical getaway unforgettable.
                    </p>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4>Quick Links</h4>
                    <ul className={styles.links}>
                        <li><Link href="/about">About Us</Link></li>
                        <li><Link href="/things-to-do">Things To Do</Link></li>
                        <li><Link href="/beaches">Beaches</Link></li>
                        <li><Link href="/support">Help & FAQ</Link></li>
                        <li><Link href="/guide">Travel Guide</Link></li>
                        <li><Link href="/blog">Blog</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4>Tour Packages</h4>
                    <ul className={styles.links}>
                        <li><Link href="/tours/honeymoon">Honeymoon Specials</Link></li>
                        <li><Link href="/tours/family">Family Packages</Link></li>
                        <li><Link href="/tours/island-hopping">Island Hopping</Link></li>
                        <li><Link href="/tours/custom">Custom Tours</Link></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4>Contact Us</h4>
                    <ul className={styles.contactInfo}>
                        <li>
                            <Mail size={16} />
                            <span>agentbazar.in@gmail.com</span>
                        </li>
                        <li>
                            <Phone size={16} />
                            <span>094350 09519</span>
                        </li>
                        <li>
                            <MapPin size={16} />
                            <span>1st Floor, Jivitesh Manor, Sree Nagar Main Rd, near Zoo Road, Borah Market, Sree Nagar, Guwahati, Assam 781005</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className={styles.copyright}>
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Phu Quoc for you. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
