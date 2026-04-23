"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { 
  Bell, 
  Shield, 
  Moon, 
  Smartphone, 
  User, 
  CreditCard, 
  LogOut,
  ChevronRight,
  Droplets,
  Car
} from "lucide-react";
import styles from "./page.module.css";

export default function SettingsPage() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [hydration, setHydration] = useState(true);
  const [safeRide, setSafeRide] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    setIsLoggingOut(true);
    await signOut({ callbackUrl: "/login", redirect: false });
    router.push("/login");
    router.refresh();
  }
  
  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <span className="label">Account</span>
            <h1 className={styles.title}>Settings</h1>
          </div>
        </div>

        <div className={styles.settingsGroup}>
          <h3 className={styles.groupTitle}>Profile & Account</h3>
          <div className={styles.card}>
            <button className={styles.row} onClick={() => alert("Personal Information coming soon!")}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconBlue}`}>
                  <User size={18} />
                </div>
                <span>Personal Information</span>
              </div>
              <ChevronRight size={18} className={styles.chevron} />
            </button>
            <button className={styles.row} onClick={() => alert("Payment Methods coming soon!")}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconPurple}`}>
                  <CreditCard size={18} />
                </div>
                <span>Payment Methods</span>
              </div>
              <ChevronRight size={18} className={styles.chevron} />
            </button>
          </div>
        </div>

        <div className={styles.settingsGroup}>
          <h3 className={styles.groupTitle}>App Preferences</h3>
          <div className={styles.card}>
            <div className={styles.row}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconAmber}`}>
                  <Bell size={18} />
                </div>
                <div>
                  <span>Push Notifications</span>
                  <p className={styles.subText}>Alerts for squad check-ins</p>
                </div>
              </div>
              <label className={styles.switch}>
                <input 
                  type="checkbox" 
                  checked={notifications} 
                  onChange={() => setNotifications(!notifications)} 
                />
                <span className={styles.slider}></span>
              </label>
            </div>
            <button className={styles.row} onClick={() => alert("Dark Mode settings are locked")}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconDark}`}>
                  <Moon size={18} />
                </div>
                <span>Dark Mode</span>
              </div>
              <span className={styles.valueText}>Always On</span>
            </button>
          </div>
        </div>

        <div className={styles.settingsGroup}>
          <h3 className={styles.groupTitle}>Safety Features</h3>
          <div className={styles.card}>
            <div className={styles.row}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconTeal}`}>
                  <Droplets size={18} />
                </div>
                <div>
                  <span>Hydration Reminders</span>
                  <p className={styles.subText}>Prompt to drink water</p>
                </div>
              </div>
              <label className={styles.switch}>
                <input 
                  type="checkbox" 
                  checked={hydration} 
                  onChange={() => setHydration(!hydration)} 
                />
                <span className={styles.slider}></span>
              </label>
            </div>
            <div className={styles.row}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconGreen}`}>
                  <Car size={18} />
                </div>
                <div>
                  <span>Auto Safe Ride</span>
                  <p className={styles.subText}>Book cab if BAC {" > "} 0.08</p>
                </div>
              </div>
              <label className={styles.switch}>
                <input 
                  type="checkbox" 
                  checked={safeRide} 
                  onChange={() => setSafeRide(!safeRide)} 
                />
                <span className={styles.slider}></span>
              </label>
            </div>
            <button className={styles.row} onClick={() => alert("Emergency Contacts coming soon!")}>
              <div className={styles.rowLeft}>
                <div className={`${styles.iconBox} ${styles.iconRed}`}>
                  <Shield size={18} />
                </div>
                <span>Emergency Contacts</span>
              </div>
              <ChevronRight size={18} className={styles.chevron} />
            </button>
          </div>
        </div>

        <button className={styles.logoutBtn} onClick={handleLogout} disabled={isLoggingOut}>
          <LogOut size={18} /> {isLoggingOut ? "Logging Out..." : "Log Out"}
        </button>

        <p className={styles.version}>DrinkBuzz App v0.1.0 • Build 2026</p>
      </main>
      <BottomNav />
    </div>
  );
}
