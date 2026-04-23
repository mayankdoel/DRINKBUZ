"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import TopNav from "./components/TopNav";
import BottomNav from "./components/BottomNav";
import FAB from "./components/FAB";
import LiveSession from "./components/LiveSession";
import FeedCard from "./components/FeedCard";
import { feedItems, currentUser, badges } from "./lib/data";
import type { FeedItem } from "./lib/types";
import {
  TrendingUp,
  Flame,
  Zap,
  ChevronRight,
  Star,
} from "lucide-react";
import styles from "./page.module.css";

function formatRelativeTime(value?: string) {
  if (!value) {
    return "Just now";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Just now";
  }

  const diffMs = Date.now() - date.getTime();
  const diffMinutes = Math.max(1, Math.floor(diffMs / 60000));

  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) {
    return `${diffHours}h ago`;
  }

  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export default function HomePage() {
  const { data: session } = useSession();
  const unlockedBadges = badges.filter((b) => !b.locked).slice(0, 4);
  const [filter, setFilter] = useState("All");
  const [dbDrinks, setDbDrinks] = useState<any[]>([]);
  const [stats, setStats] = useState({ totalDrinks: 0, totalSessions: 0, totalVenues: 0 });

  useEffect(() => {
    fetch("/api/drinks")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setDbDrinks(data);
      })
      .catch(err => console.error("Failed to fetch drinks", err));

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

  const combinedFeed: FeedItem[] = [
    ...[...dbDrinks]
      .sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())
      .map((d) => ({
      id: String(d._id),
      userId: d.userId || String(d._id),
      type: "drink_log" as const,
      name: d.user?.name || "Guest User",
      username: d.user?.username || "guestuser",
      drink: d.name,
      drinkCategory: d.category,
      venue: d.venue || undefined,
      squad: d.squad || undefined,
      imageUrl: d.imageUrl || undefined,
      review: d.review || undefined,
      timestamp: formatRelativeTime(d.createdAt),
      likes: typeof d.likes === "number" ? d.likes : 0,
      comments: Array.isArray(d.comments) ? d.comments.length : 0,
      commentList: Array.isArray(d.comments)
        ? d.comments.map((comment: any) => ({
            id: String(comment._id),
            name: comment.user?.name || "Guest User",
            username: comment.user?.username || "user",
            text: comment.text,
            createdAt: comment.createdAt,
          }))
        : undefined,
      liked: false,
      rating: typeof d.rating === "number" ? d.rating : undefined,
    })),
    ...feedItems
  ];

  const displayedFeed = combinedFeed.filter(item => {
    if (filter === "All") return true;
    if (filter === "Following") return item.liked; // mock following by checking if liked
    if (filter === "Nearby") return item.venue !== undefined; // mock nearby
    return true;
  });

  return (
    <div className="app-shell">
      <TopNav />

      <main className={styles.main}>
        <div className={styles.layout}>
          {/* Primary column — feed */}
          <div className={styles.feedCol}>
            {/* Live session */}
            <LiveSession
              title="Friday Frenzy"
              venue="Hop Haus"
              drinks={6}
              spend={3240}
              duration="4h 15m"
              xp={120}
              bac={0.04}
            />

            {/* Feed header */}
            <div className={styles.feedHeader}>
              <div>
                <span className="label">Activity Feed</span>
                <h2 className={styles.feedTitle}>What your squad is drinking</h2>
              </div>
              <div className={styles.feedFilters}>
                <button 
                  className={`${styles.filterBtn} ${filter === "All" ? styles.filterActive : ""}`}
                  onClick={() => setFilter("All")}
                >
                  All
                </button>
                <button 
                  className={`${styles.filterBtn} ${filter === "Following" ? styles.filterActive : ""}`}
                  onClick={() => setFilter("Following")}
                >
                  Following
                </button>
                <button 
                  className={`${styles.filterBtn} ${filter === "Nearby" ? styles.filterActive : ""}`}
                  onClick={() => setFilter("Nearby")}
                >
                  Nearby
                </button>
              </div>
            </div>

            {/* Feed items */}
            <div className={styles.feedList}>
              {displayedFeed.length > 0 ? displayedFeed.map((item, i) => (
                <div key={item.id} style={{ animationDelay: `${i * 80}ms` }}>
                  <FeedCard item={item} />
                </div>
              )) : (
                <div style={{ padding: "40px", textAlign: "center", color: "var(--text-tertiary)" }}>
                  No activity found.
                </div>
              )}
            </div>
          </div>

          {/* Sidebar — right column */}
          <aside className={styles.sidebar}>
            {/* Profile card */}
            <div className={styles.profileCard}>
              <div className={styles.profileTop}>
                <div className={styles.profileAvatar}>
                  {userInitial}
                </div>
                <div>
                  <h3 className={styles.profileName}>{userName}</h3>
                  <p className={styles.profileHandle}>@{currentUser.username}</p>
                </div>
              </div>
              <div className={styles.profileStats}>
                <div>
                  <strong>{stats.totalDrinks}</strong>
                  <span>Drinks</span>
                </div>
                <div>
                  <strong>{stats.totalSessions}</strong>
                  <span>Sessions</span>
                </div>
                <div>
                  <strong>{stats.totalVenues}</strong>
                  <span>Venues</span>
                </div>
              </div>
              <div className={styles.xpBar}>
                <div className={styles.xpBarHeader}>
                  <span className={styles.xpLevel}>
                    <Zap size={14} /> Level {currentUser.level}
                  </span>
                  <span className={styles.xpText}>
                    {currentUser.xp} / {currentUser.xp + currentUser.xpToNext} XP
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
                <p className={styles.xpTitle}>{currentUser.title}</p>
              </div>
            </div>

            {/* Streak card */}
            <div className={styles.streakCard}>
              <div className={styles.streakTop}>
                <Flame size={20} className={styles.flameIcon} />
                <div>
                  <h4 className={styles.streakCount}>
                    {currentUser.currentStreak} weeks
                  </h4>
                  <p className={styles.streakLabel}>Current Streak</p>
                </div>
              </div>
              <div className={styles.streakDots}>
                {Array.from({ length: 12 }).map((_, i) => (
                  <span
                    key={i}
                    className={`${styles.streakDot} ${i < currentUser.currentStreak ? styles.streakDotActive : ""}`}
                  />
                ))}
              </div>
              <p className={styles.streakBest}>
                Best: {currentUser.longestStreak} weeks
              </p>
            </div>

            {/* Quick badges */}
            <div className={styles.badgesCard}>
              <div className={styles.badgesHeader}>
                <h4>Recent Badges</h4>
                <button className={styles.seeAll}>
                  See all <ChevronRight size={14} />
                </button>
              </div>
              <div className={styles.badgeGrid}>
                {unlockedBadges.map((badge) => (
                  <div key={badge.id} className={styles.badgeItem}>
                    <span className={styles.badgeEmoji}>{badge.icon}</span>
                    <span className={styles.badgeLabel}>{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div className={styles.trendingCard}>
              <div className={styles.trendingHeader}>
                <TrendingUp size={16} className={styles.trendIcon} />
                <h4>Trending Drinks</h4>
              </div>
              <ul className={styles.trendingList}>
                <li>
                  <span className={styles.trendRank}>01</span>
                  <div>
                    <strong>Smoked Old Fashioned</strong>
                    <p>↑ 34% this week</p>
                  </div>
                  <Star size={14} className={styles.trendStar} />
                </li>
                <li>
                  <span className={styles.trendRank}>02</span>
                  <div>
                    <strong>Belgian Tripel</strong>
                    <p>↑ 28% this week</p>
                  </div>
                  <Star size={14} className={styles.trendStar} />
                </li>
                <li>
                  <span className={styles.trendRank}>03</span>
                  <div>
                    <strong>Botanical Gin</strong>
                    <p>↑ 22% this week</p>
                  </div>
                  <Star size={14} className={styles.trendStar} />
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </main>

      <FAB />
      <BottomNav />
    </div>
  );
}
