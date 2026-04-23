"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import {
  Home,
  Trophy,
  BarChart3,
  Shield,
  MapPin,
  Bell,
  Search,
  User,
  Settings,
  Users,
} from "lucide-react";
import styles from "./TopNav.module.css";

export default function TopNav() {
  const pathname = usePathname();
  const { data: session, status } = useSession();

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
            href="/squad"
            className={`${styles.navLink} ${pathname === "/squad" ? styles.active : ""}`}
          >
            <Users size={18} />
            <span>Squad</span>
          </Link>
        </nav>

        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notifDot} />
          </button>
          <Link href="/settings" className={styles.iconBtn} aria-label="Settings">
            <Settings size={20} />
          </Link>
          <Link href="/profile" className={styles.profileBtn}>
            <User size={20} />
          </Link>
          {status === "authenticated" && (
            <button
              type="button"
              className={styles.logoutBtn}
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
