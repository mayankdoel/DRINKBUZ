"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import FAB from "../components/FAB";
import { leaderboardData } from "../lib/data";
import {
  Trophy,
  Crown,
  TrendingUp,
  TrendingDown,
  Minus,
  Zap,
  Flame,
  Medal,
  Users,
  Globe,
  MapPin,
} from "lucide-react";
import styles from "./page.module.css";

type BoardType = "friends" | "global" | "local";

export default function LeaderboardPage() {
  const [boardType, setBoardType] = useState<BoardType>("friends");

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown size={18} className={styles.gold} />;
    if (rank === 2) return <Medal size={18} className={styles.silver} />;
    if (rank === 3) return <Medal size={18} className={styles.bronze} />;
    return <span className={styles.rankNum}>{String(rank).padStart(2, "0")}</span>;
  };

  const getChangeIcon = (change: string) => {
    if (change === "up") return <TrendingUp size={14} className={styles.changeUp} />;
    if (change === "down")
      return <TrendingDown size={14} className={styles.changeDown} />;
    return <Minus size={14} className={styles.changeSame} />;
  };

  // Mocking different leaderboards by sorting/reversing data
  const getDisplayedData = () => {
    let data = [...leaderboardData];
    if (boardType === "global") {
      data = data.sort((a, b) => b.xp - a.xp).map((d, i) => ({ ...d, rank: i + 1, xp: d.xp * 5 }));
    } else if (boardType === "local") {
      data = data.filter(d => d.streak > 5).map((d, i) => ({ ...d, rank: i + 1 }));
    }
    return data;
  };

  const displayedData = getDisplayedData();
  const top3 = displayedData.slice(0, 3);
  const remaining = displayedData;

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="label">Rankings</span>
            <h1 className={styles.title}>Leaderboard</h1>
          </div>
          <div className={styles.boardToggle}>
            <button
              className={`${styles.boardBtn} ${boardType === "friends" ? styles.boardBtnActive : ""}`}
              onClick={() => setBoardType("friends")}
            >
              <Users size={16} /> Friends
            </button>
            <button
              className={`${styles.boardBtn} ${boardType === "global" ? styles.boardBtnActive : ""}`}
              onClick={() => setBoardType("global")}
            >
              <Globe size={16} /> Global
            </button>
            <button
              className={`${styles.boardBtn} ${boardType === "local" ? styles.boardBtnActive : ""}`}
              onClick={() => setBoardType("local")}
            >
              <MapPin size={16} /> Local
            </button>
          </div>
        </div>

        {/* Top 3 Podium */}
        {top3.length >= 3 && (
        <div className={styles.podium}>
          {/* 2nd place */}
          <div className={`${styles.podiumCard} ${styles.podiumSecond}`}>
            <div className={`${styles.podiumAvatar} ${styles.avatarSilver}`}>
              {top3[1].name[0]}
            </div>
            <h3 className={styles.podiumName}>{top3[1].name}</h3>
            <p className={styles.podiumHandle}>@{top3[1].username}</p>
            <div className={styles.podiumXp}>
              <Zap size={14} /> {top3[1].xp.toLocaleString()} XP
            </div>
            <div className={styles.podiumRank}>2</div>
          </div>

          {/* 1st place */}
          <div className={`${styles.podiumCard} ${styles.podiumFirst}`}>
            <div className={styles.crownWrapper}>
              <Crown size={28} className={styles.crownIcon} />
            </div>
            <div className={`${styles.podiumAvatar} ${styles.avatarGold}`}>
              {top3[0].name[0]}
            </div>
            <h3 className={styles.podiumName}>{top3[0].name}</h3>
            <p className={styles.podiumHandle}>@{top3[0].username}</p>
            <div className={styles.podiumXp}>
              <Zap size={14} /> {top3[0].xp.toLocaleString()} XP
            </div>
            <div className={styles.podiumStreak}>
              <Flame size={14} /> {top3[0].streak}w streak
            </div>
            <div className={styles.podiumRank}>1</div>
          </div>

          {/* 3rd place */}
          <div className={`${styles.podiumCard} ${styles.podiumThird}`}>
            <div className={`${styles.podiumAvatar} ${styles.avatarBronze}`}>
              {top3[2].name[0]}
            </div>
            <h3 className={styles.podiumName}>{top3[2].name}</h3>
            <p className={styles.podiumHandle}>@{top3[2].username}</p>
            <div className={styles.podiumXp}>
              <Zap size={14} /> {top3[2].xp.toLocaleString()} XP
            </div>
            <div className={styles.podiumRank}>3</div>
          </div>
        </div>
        )}

        {/* Full list */}
        <div className={styles.listSection}>
          <h3 className={styles.listTitle}>Full Rankings</h3>
          <div className={styles.list}>
            {remaining.map((entry, i) => (
              <div
                key={entry.userId}
                className={`${styles.listItem} ${entry.userId === "user_001" ? styles.listItemMe : ""}`}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={styles.listRank}>{getRankIcon(entry.rank)}</div>
                <div className={styles.listAvatar}>{entry.name[0]}</div>
                <div className={styles.listInfo}>
                  <strong>{entry.name}</strong>
                  <span>@{entry.username} · Lvl {entry.level}</span>
                </div>
                <div className={styles.listStreak}>
                  <Flame size={14} />
                  {entry.streak}w
                </div>
                <div className={styles.listXp}>
                  {entry.xp.toLocaleString()} XP
                </div>
                <div className={styles.listChange}>
                  {getChangeIcon(entry.change)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Your position card */}
        <div className={styles.yourPosition}>
          <Trophy size={20} className={styles.trophyIcon} />
          <div>
            <strong>You&apos;re ranked #2</strong>
            <p>1,560 XP away from #1. Keep going!</p>
          </div>
        </div>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}
