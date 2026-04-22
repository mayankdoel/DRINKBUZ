"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Trophy,
  PlusCircle,
  BarChart3,
  User,
  Shield,
  MapPin,
  Bell,
  Search,
} from "lucide-react";
import styles from "./TopNav.module.css";

export default function TopNav() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>🍺</span>
          <span className={styles.logoText}>DRINKBUZZ</span>
        </Link>

        <nav className={styles.desktopNav}>
          <Link
            href="/"
            className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}
          >
            <Home size={18} />
            <span>Feed</span>
          </Link>
          <Link
            href="/sessions"
            className={`${styles.navLink} ${pathname === "/sessions" ? styles.active : ""}`}
          >
            <BarChart3 size={18} />
            <span>Sessions</span>
          </Link>
          <Link
            href="/leaderboard"
            className={`${styles.navLink} ${pathname === "/leaderboard" ? styles.active : ""}`}
          >
            <Trophy size={18} />
            <span>Leaderboard</span>
          </Link>
          <Link
            href="/venues"
            className={`${styles.navLink} ${pathname === "/venues" ? styles.active : ""}`}
          >
            <MapPin size={18} />
            <span>Venues</span>
          </Link>
          <Link
            href="/safety"
            className={`${styles.navLink} ${pathname === "/safety" ? styles.active : ""}`}
          >
            <Shield size={18} />
            <span>Safety</span>
          </Link>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Search">
            <Search size={20} />
          </button>
          <button className={styles.iconBtn} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notifDot} />
          </button>
          <Link href="/profile" className={styles.profileBtn}>
            <span className={styles.profileAvatar}>P</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
