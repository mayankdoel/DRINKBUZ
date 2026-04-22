"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Trophy, BarChart3, User } from "lucide-react";
import styles from "./BottomNav.module.css";

const navItems = [
  { href: "/", icon: Home, label: "Feed" },
  { href: "/sessions", icon: BarChart3, label: "Sessions" },
  { href: "/leaderboard", icon: Trophy, label: "Board" },
  { href: "/profile", icon: User, label: "Profile" },
];

export default function BottomNav() {
  const pathname = usePathname();

  // Hide on age gate and onboarding
  if (pathname === "/age-gate" || pathname === "/onboarding") return null;

  return (
    <nav className={styles.bottomNav}>
      <div className={styles.inner}>
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
