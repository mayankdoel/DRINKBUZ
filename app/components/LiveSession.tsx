"use client";

import { Clock, MapPin, Zap } from "lucide-react";
import styles from "./LiveSession.module.css";

interface LiveSessionProps {
  title: string;
  venue: string;
  drinks: number;
  spend: number;
  duration: string;
  xp: number;
  bac: number;
}

export default function LiveSession({
  title,
  venue,
  drinks,
  spend,
  duration,
  xp,
  bac,
}: LiveSessionProps) {
  return (
    <div className={styles.banner}>
      <div className={styles.pulse} />
      <div className={styles.content}>
        <div className={styles.top}>
          <div className={styles.liveTag}>
            <span className={styles.liveDot} />
            Live Session
          </div>
          <span className={styles.xpBadge}>
            <Zap size={14} />+{xp} XP
          </span>
        </div>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <span>
            <MapPin size={14} /> {venue}
          </span>
          <span>
            <Clock size={14} /> {duration}
          </span>
        </div>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{String(drinks).padStart(2, "0")}</span>
            <span className={styles.statLabel}>Drinks</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>₹{spend.toLocaleString()}</span>
            <span className={styles.statLabel}>Spend</span>
          </div>
          <div className={styles.stat}>
            <span className={`${styles.statValue} ${bac > 0.05 ? styles.warning : ""}`}>
              {bac.toFixed(2)}%
            </span>
            <span className={styles.statLabel}>BAC</span>
          </div>
        </div>
      </div>
    </div>
  );
}
