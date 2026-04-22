"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import FAB from "../components/FAB";
import { recentSessions, analyticsData } from "../lib/data";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Zap,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Wine,
} from "lucide-react";
import styles from "./page.module.css";

type TimeRange = "week" | "month" | "year";

export default function SessionsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>("month");

  const maxDrinks = Math.max(...analyticsData.weeklyData.map((d) => d.drinks));

  const getMultiplier = () => {
    if (timeRange === "week") return 0.25;
    if (timeRange === "year") return 12;
    return 1;
  };

  const mult = getMultiplier();

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="label">Sessions & Analytics</span>
            <h1 className={styles.title}>Your Drinking Dashboard</h1>
          </div>
          <div className={styles.timeToggle}>
            {(["week", "month", "year"] as TimeRange[]).map((t) => (
              <button
                key={t}
                className={`${styles.timeBtn} ${timeRange === t ? styles.timeBtnActive : ""}`}
                onClick={() => setTimeRange(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "var(--amber-soft)" }}>
              <Wine size={20} color="var(--amber)" />
            </div>
            <div>
              <span className={styles.statValue}>{Math.round(analyticsData.drinksThisMonth * mult)}</span>
              <span className={styles.statLabel}>Drinks Logged</span>
            </div>
            <span className={styles.statTrend}>
              <TrendingUp size={14} /> +12%
            </span>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "var(--teal-soft)" }}>
              <Calendar size={20} color="var(--teal)" />
            </div>
            <div>
              <span className={styles.statValue}>{Math.round(analyticsData.sessionsThisMonth * mult)}</span>
              <span className={styles.statLabel}>Sessions</span>
            </div>
            <span className={styles.statTrend}>
              <TrendingUp size={14} /> +8%
            </span>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "var(--pink-soft)" }}>
              <DollarSign size={20} color="var(--pink)" />
            </div>
            <div>
              <span className={styles.statValue}>
                ₹{Math.round(analyticsData.spendThisMonth * mult).toLocaleString()}
              </span>
              <span className={styles.statLabel}>Total Spend</span>
            </div>
            <span className={`${styles.statTrend} ${styles.trendDown}`}>
              <TrendingDown size={14} /> -5%
            </span>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statIcon} style={{ background: "var(--purple-soft)" }}>
              <Zap size={20} color="var(--purple)" />
            </div>
            <div>
              <span className={styles.statValue}>{Math.round(analyticsData.newDrinksTried * mult)}</span>
              <span className={styles.statLabel}>New Drinks Tried</span>
            </div>
            <span className={styles.statTrend}>
              <TrendingUp size={14} /> +34%
            </span>
          </div>
        </div>

        {/* Charts Row */}
        <div className={styles.chartsRow}>
          {/* Weekly bar chart */}
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Weekly Activity</h3>
            <div className={styles.barChart}>
              {analyticsData.weeklyData.map((day) => (
                <div key={day.day} className={styles.barCol}>
                  <div className={styles.barTrack}>
                    <div
                      className={styles.barFill}
                      style={{
                        height: `${maxDrinks > 0 ? (day.drinks / maxDrinks) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className={styles.barLabel}>{day.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category breakdown */}
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Drink Categories</h3>
            <div className={styles.categoryList}>
              {analyticsData.categoryBreakdown.map((cat) => (
                <div key={cat.category} className={styles.categoryItem}>
                  <div className={styles.categoryInfo}>
                    <span className={styles.categoryName}>
                      {cat.category.charAt(0).toUpperCase() + cat.category.slice(1)}
                    </span>
                    <span className={styles.categoryCount}>
                      {cat.count} drinks · {cat.percentage}%
                    </span>
                  </div>
                  <div className={styles.categoryTrack}>
                    <div
                      className={styles.categoryFill}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Session History */}
        <div className={styles.historySection}>
          <div className={styles.historyHeader}>
            <h3>Session History</h3>
            <span className={styles.historyCount}>
              {recentSessions.length} sessions
            </span>
          </div>
          <div className={styles.sessionList}>
            {recentSessions.map((session, i) => (
              <article
                key={session.id}
                className={styles.sessionCard}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={styles.sessionLeft}>
                  <div className={styles.sessionDate}>
                    <span className={styles.dateDay}>
                      {new Date(session.startTime).getDate()}
                    </span>
                    <span className={styles.dateMonth}>
                      {new Date(session.startTime).toLocaleDateString("en", {
                        month: "short",
                      })}
                    </span>
                  </div>
                  <div className={styles.sessionInfo}>
                    <h4>{session.title}</h4>
                    <div className={styles.sessionMeta}>
                      {session.venue && (
                        <span>
                          <MapPin size={13} /> {session.venue}
                        </span>
                      )}
                      <span>
                        <Clock size={13} />{" "}
                        {new Date(session.startTime).toLocaleTimeString("en", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      {session.participants && session.participants.length > 0 && (
                        <span>
                          <Users size={13} /> {session.participants.length} friends
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.sessionRight}>
                  <div className={styles.sessionStat}>
                    <strong>{session.totalUnits}</strong>
                    <span>units</span>
                  </div>
                  <div className={styles.sessionStat}>
                    <strong>₹{session.totalSpend.toLocaleString()}</strong>
                    <span>spend</span>
                  </div>
                  <div className={styles.sessionXp}>
                    <Zap size={14} /> +{session.xpEarned}
                  </div>
                  <ChevronRight size={18} className={styles.sessionChevron} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}
