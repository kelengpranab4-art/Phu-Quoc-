"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import styles from "./Navbar.module.css";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { name: "Home", href: "/" },
    {
        name: "Things To Do",
        href: "/things-to-do",
        subItems: [
            { name: "🏄 Thrilling Water Sports", href: "/things-to-do#water-sports" },
            { name: "🏝️ Island Adventures", href: "/things-to-do#island-tours" },
            { name: "🌙 Night Market Magic", href: "/things-to-do#night-markets" },
            { name: "🍹 Nightlife & Bars", href: "/nightlife" },
            { name: "✨ Explore Everything", href: "/things-to-do" }
        ]
    },
    {
        name: "Beaches",
        href: "/beaches",
        subItems: [
            { name: "🌊 Sao Beach Paradise", href: "/beaches#sao-beach" },
            { name: "🌅 Long Beach Sunset", href: "/beaches#long-beach" },
            { name: "🏖️ Ong Lang Hideaway", href: "/beaches#ong-lang" },
            { name: "🏝️ Discover All Beaches", href: "/beaches" }
        ]
    },
    {
        name: "Tours",
        href: "/tours",
        subItems: [
            { name: "💑 Romantic Honeymoon", href: "/tours/honeymoon" },
            { name: "👨‍👩‍👧‍👦 Family Fun Packages", href: "/tours/family" },
            { name: "🎯 Browse All Tours", href: "/tours" }
        ]
    },
    {
        name: "Guide",
        href: "/guide",
        subItems: [
            { name: "📖 Complete Travel Guide", href: "/guide" },
            { name: "🗺️ Perfect Itineraries", href: "/itineraries" },
            { name: "❓ Help & FAQ", href: "/support" },
            { name: "✍️ Travel Journal", href: "/blog" }
        ]
    },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on path change
    useEffect(() => {
        setIsOpen(false);
        setActiveDropdown(null);
    }, [pathname]);

    const handleMouseEnter = (name) => {
        if (window.innerWidth > 1024) {
            setActiveDropdown(name);
        }
    };

    const handleMouseLeave = () => {
        if (window.innerWidth > 1024) {
            setActiveDropdown(null);
        }
    };

    const toggleDropdown = (name) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    return (
        <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ""}`}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Phu Quoc <span className={`text-gold ${styles.logospan}`}>for you</span>
                </Link>

                {/* Desktop Menu */}
                <div className={styles.desktopMenu}>
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className={styles.navItem}
                            onMouseEnter={() => handleMouseEnter(link.name)}
                            onMouseLeave={handleMouseLeave}
                        >
                            {link.subItems ? (
                                <div className={styles.dropdownTrigger}>
                                    <span
                                        className={`${styles.navLink} ${pathname.startsWith(link.href) ? styles.active : ""}`}
                                    >
                                        {link.name} <ChevronDown size={14} className={styles.chevron} />
                                    </span>

                                    <AnimatePresence>
                                        {activeDropdown === link.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                transition={{ duration: 0.2 }}
                                                className={styles.dropdownMenu}
                                            >
                                                {link.subItems.map((subItem) => (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        className={styles.dropdownItem}
                                                    >
                                                        {subItem.name}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <Link
                                    href={link.href}
                                    className={`${styles.navLink} ${pathname === link.href ? styles.active : ""}`}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}

                    <Link href="/contact" className="btn btn-primary">
                        Plan My Trip
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className={styles.mobileToggle}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`${styles.mobileMenu} ${styles.open}`}
                        >
                            {navLinks.map((link) => (
                                <div key={link.name} className={styles.mobileNavItem}>
                                    {link.subItems ? (
                                        <>
                                            <button
                                                className={styles.mobileNavLink}
                                                onClick={() => toggleDropdown(link.name)}
                                            >
                                                {link.name}
                                                <ChevronDown
                                                    size={16}
                                                    style={{
                                                        transform: activeDropdown === link.name ? 'rotate(180deg)' : 'rotate(0)',
                                                        transition: 'transform 0.3s'
                                                    }}
                                                />
                                            </button>
                                            <AnimatePresence>
                                                {activeDropdown === link.name && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: "auto", opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        className={styles.mobileDropdown}
                                                    >
                                                        {link.subItems.map((subItem) => (
                                                            <Link
                                                                key={subItem.name}
                                                                href={subItem.href}
                                                                className={styles.mobileDropdownItem}
                                                                onClick={() => setIsOpen(false)}
                                                            >
                                                                {subItem.name}
                                                            </Link>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className={styles.mobileNavLink}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                            <Link
                                href="/contact"
                                className="btn btn-primary"
                                onClick={() => setIsOpen(false)}
                                style={{ marginTop: '20px', width: '100%', textAlign: 'center' }}
                            >
                                Plan My Trip
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
}
