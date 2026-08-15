"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Play, Pause } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useAudio } from "@/context/AudioContext";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "proof-of-work" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { isPlaying, togglePlay } = useAudio();

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    // Hysteresis threshold to eliminate micro-scroll flickering
    if (y > 90) {
      setScrolled(true);
    } else if (y < 40) {
      setScrolled(false);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return (
    <header className={`${styles.headerWrapper} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.inner}>
        {/* Logo wrapper for sliding layout transition */}
        <div className={styles.logoWrapper}>
          <div className={styles.logoGroup}>
            <Link href="/" className={styles.logo}>
              <img src="/images/Logo_Portfolio.jpg" alt="Jay" className={styles.logoImage} />
            </Link>
          </div>
        </div>

        {/* The sliding spacer */}
        <div className={styles.spacer} />

        {/* Navigation Capsule Group */}
        <div className={styles.capsuleWrapper}>
          <nav className={styles.capsule} role="navigation" aria-label="Main navigation">
            {/* Logo inside Capsule (visible ONLY when scrolled) */}
            {scrolled && (
              <Link href="/" className={styles.capsuleLogo}>
                <img src="/images/Logo_Portfolio.jpg" alt="Jay" className={styles.capsuleLogoImage} />
              </Link>
            )}

            {/* Audio Pause / Play Button */}
            <button
              className={styles.audioBtn}
              onClick={togglePlay}
              title={isPlaying ? "Pause background music" : "Play background music"}
              aria-label="Toggle background music"
            >
              {isPlaying ? (
                <Pause size={13} style={{ display: "block" }} />
              ) : (
                <Play size={13} style={{ display: "block", marginLeft: "1.5px" }} />
              )}
            </button>

            {/* Nav Links */}
            <ul className={styles.navLinks}>
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${styles.navLink} ${isActive ? styles.active : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Theme Toggle Button */}
            <button
              className={styles.themeBtn}
              onClick={toggleTheme}
              title="Toggle theme mode"
              aria-label="Toggle theme mode"
            >
              {theme === "dark" ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
