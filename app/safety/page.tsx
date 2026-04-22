"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import { safetyData } from "../lib/data";
import {
  Shield,
  Droplets,
  Gauge,
  Car,
  Bell,
  Phone,
  Heart,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Activity,
} from "lucide-react";
import styles from "./page.module.css";

export default function SafetyPage() {
  const [dailyLimit, setDailyLimit] = useState(safetyData.dailyLimit);
  const bacPercentage = Math.min((safetyData.bac / 0.08) * 100, 100);
  const drinksPercentage = (safetyData.drinksToday / dailyLimit) * 100;

  const getBacStatus = (bac: number) => {
    if (bac < 0.03) return { label: "Sober", color: "var(--green)", level: "safe" };
    if (bac < 0.05) return { label: "Mildly Affected", color: "var(--yellow)", level: "mild" };
    if (bac < 0.08) return { label: "Affected", color: "var(--amber)", level: "warning" };
    return { label: "Impaired", color: "var(--red)", level: "danger" };
  };

  const bacStatus = getBacStatus(safetyData.bac);

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <Shield size={28} className={styles.shieldIcon} />
          <div>
            <span className="label">Safety Center</span>
            <h1 className={styles.title}>Stay Safe Tonight</h1>
          </div>
        </div>

        <p className={styles.subtitle}>
          Your safety dashboard — real-time monitoring, hydration reminders, and
          emergency tools. Built into every session.
        </p>

        {/* BAC Card */}
        <div className={styles.bacCard}>
          <div className={styles.bacHeader}>
            <div>
              <h3>Blood Alcohol Content</h3>
              <p>Estimated based on weight, gender, and drinks logged</p>
            </div>
            <div className={`${styles.bacPill} ${styles[bacStatus.level]}`}>
              {bacStatus.label}
            </div>
          </div>

          <div className={styles.bacDisplay}>
            <div className={styles.bacGauge}>
              <svg viewBox="0 0 120 120" className={styles.gaugeSvg}>
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={bacStatus.color}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${bacPercentage * 3.27} 327`}
                  transform="rotate(-90 60 60)"
                  className={styles.gaugeProgress}
                />
              </svg>
              <div className={styles.bacValue}>
                <span>{safetyData.bac.toFixed(2)}</span>
                <small>% BAC</small>
              </div>
            </div>

            <div className={styles.bacInfo}>
              <div className={styles.bacInfoItem}>
                <Activity size={16} />
                <div>
                  <strong>{safetyData.drinksToday} drinks</strong>
                  <p>logged today</p>
                </div>
              </div>
              <div className={styles.bacInfoItem}>
                <Gauge size={16} />
                <div>
                  <strong>~2.5 hours</strong>
                  <p>to reach 0.00% BAC</p>
                </div>
              </div>
              <div className={styles.bacScale}>
                <div className={styles.scaleBar}>
                  <div
                    className={styles.scaleMarker}
                    style={{ left: `${bacPercentage}%` }}
                  />
                </div>
                <div className={styles.scaleLabels}>
                  <span>0.00</span>
                  <span>0.04</span>
                  <span style={{ color: "var(--red)" }}>0.08</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of safety features */}
        <div className={styles.featureGrid}>
          {/* Drink Limit */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconAmber}`}>
                <Bell size={20} />
              </div>
              <h4>Daily Drink Limit</h4>
            </div>
            <div className={styles.limitDisplay}>
              <div className={styles.limitProgress}>
                <div className={styles.limitTrack}>
                  <div
                    className={styles.limitFill}
                    style={{
                      width: `${Math.min(drinksPercentage, 100)}%`,
                      background:
                        drinksPercentage > 80
                          ? "var(--red)"
                          : "linear-gradient(90deg, var(--teal), var(--amber))",
                    }}
                  />
                </div>
                <span>
                  {safetyData.drinksToday} / {dailyLimit}
                </span>
              </div>
              <div className={styles.limitBtns}>
                <button onClick={() => setDailyLimit(Math.max(1, dailyLimit - 1))}>
                  −
                </button>
                <span>{dailyLimit}</span>
                <button onClick={() => setDailyLimit(dailyLimit + 1)}>
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Hydration */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconTeal}`}>
                <Droplets size={20} />
              </div>
              <h4>Hydration Reminder</h4>
            </div>
            <div className={styles.featureBody}>
              <div className={styles.statusRow}>
                <CheckCircle2 size={16} className={styles.checkIcon} />
                <span>Active — reminders every 2 drinks</span>
              </div>
              <p className={styles.featureDesc}>
                You&#39;ll be prompted to drink water after logging your next
                alcoholic drink.
              </p>
            </div>
          </div>

          {/* Pace Alert */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconPurple}`}>
                <Gauge size={20} />
              </div>
              <h4>Pace Alerts</h4>
            </div>
            <div className={styles.featureBody}>
              <div className={styles.statusRow}>
                <CheckCircle2 size={16} className={styles.checkIcon} />
                <span>Monitoring — safe pace maintained</span>
              </div>
              <p className={styles.featureDesc}>
                Warns if you exceed 2 drinks per hour. Current pace: 1.2
                drinks/hr.
              </p>
            </div>
          </div>

          {/* Safe Ride */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconGreen}`}>
                <Car size={20} />
              </div>
              <h4>Safe Ride Home</h4>
            </div>
            <div className={styles.featureBody}>
              <p className={styles.featureDesc}>
                One-tap ride booking via Ola or Uber. Automatically suggested
                when sessions end after 10 PM.
              </p>
              <div className={styles.rideButtons}>
                <button className={styles.rideBtn}>
                  🚕 Book Ola
                </button>
                <button className={styles.rideBtn}>
                  🚗 Book Uber
                </button>
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconPink}`}>
                <Phone size={20} />
              </div>
              <h4>Emergency Contact</h4>
            </div>
            <div className={styles.featureBody}>
              <p className={styles.featureDesc}>
                Share your live location with a trusted contact in one tap.
              </p>
              <button className={styles.emergencyBtn}>
                <Heart size={16} />
                Share Location with Emergency Contact
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Know your limits */}
          <div className={styles.featureCard}>
            <div className={styles.featureTop}>
              <div className={`${styles.featureIcon} ${styles.iconRed}`}>
                <AlertTriangle size={20} />
              </div>
              <h4>Know Your Limits</h4>
            </div>
            <div className={styles.featureBody}>
              <div className={styles.limitTips}>
                <div className={styles.tipItem}>
                  <span className={styles.tipDot} style={{ background: "var(--green)" }} />
                  <span>0.00–0.03%: Minimal effect</span>
                </div>
                <div className={styles.tipItem}>
                  <span className={styles.tipDot} style={{ background: "var(--yellow)" }} />
                  <span>0.03–0.05%: Mild impairment</span>
                </div>
                <div className={styles.tipItem}>
                  <span className={styles.tipDot} style={{ background: "var(--amber)" }} />
                  <span>0.05–0.08%: Significant impairment</span>
                </div>
                <div className={styles.tipItem}>
                  <span className={styles.tipDot} style={{ background: "var(--red)" }} />
                  <span>0.08%+: Legally impaired</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className={styles.disclaimer}>
          <AlertTriangle size={16} />
          <p>
            BAC estimates are approximations based on general formulas and should
            not be used to determine fitness to drive. Always err on the side of
            caution. If in doubt, don&#39;t drive.
          </p>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
