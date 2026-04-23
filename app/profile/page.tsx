"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import { currentUser, badges, recentSessions, analyticsData } from "../lib/data";
import {
  Zap,
  Flame,
  MapPin,
  Calendar,
  Wine,
  Edit3,
  Share2,
  Settings,
  Award,
  Lock,
  ChevronRight,
  Star,
  Crown,
  Camera,
} from "lucide-react";
import styles from "./page.module.css";

export default function ProfilePage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"stats" | "history">("stats");
  const [stats, setStats] = useState({ totalDrinks: 0, totalSessions: 0, totalVenues: 0 });

  useEffect(() => {
    fetch("/api/users/stats")
      .then(res => res.json())
      .then(data => {
        if (data && typeof data.totalDrinks === 'number') {
          setStats(data);
        }
      })
      .catch(e => console.error(e));
  }, []);

  const userName = session?.user?.name || "User";
  const userInitial = userName.charAt(0).toUpperCase();

  const unlockedBadges = badges.filter((b) => !b.locked);
  const lockedBadges = badges.filter((b) => b.locked);

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Profile Header */}
        <div className={styles.profileHeader}>
          <div className={styles.headerBg} />
          <div className={styles.headerContent}>
            <div className={styles.avatarSection}>
              <div className={styles.avatar}>
                {userInitial}
                <div className={styles.levelBadge}>
                  <Crown size={10} />
                  {currentUser.level}
                </div>
              </div>
              <div className={styles.nameSection}>
                <h1 className={styles.name}>{userName}</h1>
                <p className={styles.username}>@{currentUser.username}</p>
                <div className={styles.titlePill}>
                  <Zap size={12} />
                  {currentUser.title}
                </div>
              </div>
            </div>
            <div className={styles.headerActions}>
              <button className="btn-secondary" onClick={() => router.push('/settings')}>
                <Edit3 size={16} /> Edit Profile
              </button>
              <button className="btn-ghost" onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: 'Drinkbuzz Profile',
                    url: window.location.href,
                  }).catch(console.error);
                }
              }}>
                <Share2 size={16} /> Share
              </button>
              <button className="btn-icon" onClick={() => router.push('/settings')}>
                <Settings size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className={styles.statsStrip}>
          <div className={styles.stripItem}>
            <Wine size={18} className={styles.stripIcon} />
            <div>
              <strong>{stats.totalDrinks}</strong>
              <span>Total Drinks</span>
            </div>
          </div>
          <div className={styles.stripItem}>
            <Calendar size={18} className={styles.stripIcon} />
            <div>
              <strong>{stats.totalSessions}</strong>
              <span>Sessions</span>
            </div>
          </div>
          <div className={styles.stripItem}>
            <MapPin size={18} className={styles.stripIcon} />
            <div>
              <strong>{stats.totalVenues}</strong>
              <span>Venues</span>
            </div>
          </div>
          <div className={styles.stripItem}>
            <Flame size={18} className={styles.stripIconFire} />
            <div>
              <strong>{currentUser.currentStreak}w</strong>
              <span>Streak</span>
            </div>
          </div>
          <div className={styles.stripItem}>
            <Award size={18} className={styles.stripIconAmber} />
            <div>
              <strong>{unlockedBadges.length}</strong>
              <span>Badges</span>
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className={styles.xpCard}>
          <div className={styles.xpHeader}>
            <div>
              <span className="label">Progression</span>
              <h3>Level {currentUser.level} — {currentUser.title}</h3>
            </div>
            <span className={styles.xpAmount}>
              {currentUser.xp.toLocaleString()} / {(currentUser.xp + currentUser.xpToNext).toLocaleString()} XP
            </span>
          </div>
          <div className={styles.xpTrack}>
            <div
              className={styles.xpFill}
              style={{
                width: `${(currentUser.xp / (currentUser.xp + currentUser.xpToNext)) * 100}%`,
              }}
            />
          </div>
          <p className={styles.xpRemaining}>
            {currentUser.xpToNext} XP to Level {currentUser.level + 1}
          </p>
        </div>

        <div className={styles.contentGrid}>
          {/* Badges Section */}
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <h3>
                <Award size={20} /> Badges Earned
              </h3>
              <span className={styles.badgeCount}>
                {unlockedBadges.length} / {badges.length}
              </span>
            </div>

            <div className={styles.badgeGrid}>
              {unlockedBadges.map((badge) => (
                <div key={badge.id} className={styles.badgeCard}>
                  <span className={styles.badgeEmoji}>{badge.icon}</span>
                  <div className={styles.badgeInfo}>
                    <strong>{badge.name}</strong>
                    <p>{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {lockedBadges.length > 0 && (
              <>
                <h4 className={styles.lockedTitle}>
                  <Lock size={14} /> Locked ({lockedBadges.length})
                </h4>
                <div className={styles.badgeGrid}>
                  {lockedBadges.slice(0, 4).map((badge) => (
                    <div
                      key={badge.id}
                      className={`${styles.badgeCard} ${styles.badgeLocked}`}
                    >
                      <span className={styles.badgeEmoji}>{badge.icon}</span>
                      <div className={styles.badgeInfo}>
                        <strong>{badge.name}</strong>
                        <p>{badge.description}</p>
                        {badge.progress !== undefined && badge.total && (
                          <div className={styles.badgeProgress}>
                            <div className={styles.badgeProgressTrack}>
                              <div
                                className={styles.badgeProgressFill}
                                style={{
                                  width: `${(badge.progress / badge.total) * 100}%`,
                                }}
                              />
                            </div>
                            <span>
                              {badge.progress}/{badge.total}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Favourites & Info */}
          <div className={styles.infoCol}>
            <div className={styles.infoCard}>
              <h4>Favourites</h4>
              <div className={styles.favList}>
                <div className={styles.favItem}>
                  <Star size={16} className={styles.favStar} />
                  <div>
                    <strong>Top Drink</strong>
                    <p>{currentUser.favouriteDrink}</p>
                  </div>
                </div>
                <div className={styles.favItem}>
                  <MapPin size={16} className={styles.favPin} />
                  <div>
                    <strong>Top Venue</strong>
                    <p>{currentUser.favouriteVenue}</p>
                  </div>
                </div>
                <div className={styles.favItem}>
                  <Wine size={16} className={styles.favWine} />
                  <div>
                    <strong>Top Category</strong>
                    <p>Cocktails</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.infoCard}>
              <h4>Monthly Spend</h4>
              <div className={styles.spendDisplay}>
                <span className={styles.spendAmount}>
                  ₹{analyticsData.spendThisMonth.toLocaleString()}
                </span>
                <span className={styles.spendLabel}>this month</span>
              </div>
              <div className={styles.miniChart}>
                {analyticsData.weeklyData.map((d) => (
                  <div
                    key={d.day}
                    className={styles.miniBar}
                    style={{
                      height: `${Math.max(
                        8,
                        (d.spend / Math.max(...analyticsData.weeklyData.map((x) => x.spend))) * 60
                      )}px`,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className={styles.infoCard}>
              <h4>Quick Links</h4>
              <div className={styles.quickLinks}>
                <button className={styles.quickLink} onClick={() => router.push('/settings')}>
                  Settings <ChevronRight size={14} />
                </button>
                <button className={styles.quickLink} onClick={() => router.push('/settings')}>
                  Privacy <ChevronRight size={14} />
                </button>
                <button className={styles.quickLink} onClick={() => router.push('/settings')}>
                  Export Data <ChevronRight size={14} />
                </button>
                <button className={styles.quickLink} onClick={() => router.push('/settings')}>
                  Help & Support <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
