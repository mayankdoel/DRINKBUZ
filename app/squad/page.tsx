"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import FAB from "../components/FAB";
import { Search, UserPlus, Flame, ShieldAlert, Check, X } from "lucide-react";
import styles from "./page.module.css";

const MOCK_FRIENDS = [
  { id: 1, name: "Alex Chen", handle: "@alexc", status: "Drinking at Hop Haus", isLive: true, streak: 12 },
  { id: 2, name: "Sam Wilson", handle: "@sammyw", status: "Offline", isLive: false, streak: 4 },
  { id: 3, name: "Jordan Lee", handle: "@jlee", status: "Drinking at The Rooftop", isLive: true, streak: 8 },
  { id: 4, name: "Casey Smith", handle: "@caseys", status: "Offline", isLive: false, streak: 1 },
];

const MOCK_REQUESTS = [
  { id: 5, name: "Taylor Swift", handle: "@taylor", mutual: 3 },
];

export default function SquadPage() {
  const [activeTab, setActiveTab] = useState("friends");

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <span className="label">Community</span>
            <h1 className={styles.title}>Your Squad</h1>
          </div>
          <button className={styles.addBtn}>
            <UserPlus size={18} />
          </button>
        </div>

        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input type="text" placeholder="Search friends or usernames..." className={styles.searchInput} />
        </div>

        <div className={styles.tabs}>
          <button 
            className={`${styles.tab} ${activeTab === "friends" ? styles.tabActive : ""}`}
            onClick={() => setActiveTab("friends")}
          >
            Friends (24)
          </button>
          <button 
            className={`${styles.tab} ${activeTab === "requests" ? styles.tabActive : ""}`}
            onClick={() => setActiveTab("requests")}
          >
            Requests (1)
          </button>
        </div>

        {activeTab === "friends" ? (
          <div className={styles.list}>
            {MOCK_FRIENDS.map((friend, i) => (
              <div key={friend.id} className={styles.friendCard} style={{ animationDelay: `${i * 60}ms` }}>
                <div className={styles.avatarWrapper}>
                  <div className={styles.avatar}>{friend.name[0]}</div>
                  {friend.isLive && <div className={styles.liveDot} />}
                </div>
                <div className={styles.friendInfo}>
                  <strong>{friend.name}</strong>
                  <p className={styles.handle}>{friend.handle}</p>
                  <p className={`${styles.status} ${friend.isLive ? styles.statusLive : ""}`}>
                    {friend.status}
                  </p>
                </div>
                <div className={styles.friendRight}>
                  <div className={styles.streak}>
                    <Flame size={14} /> {friend.streak}w
                  </div>
                  <button className={styles.actionBtnOutline}>Nudge</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.list}>
            {MOCK_REQUESTS.map((req, i) => (
              <div key={req.id} className={styles.friendCard} style={{ animationDelay: `${i * 60}ms` }}>
                <div className={styles.avatarWrapper}>
                  <div className={styles.avatar}>{req.name[0]}</div>
                </div>
                <div className={styles.friendInfo}>
                  <strong>{req.name}</strong>
                  <p className={styles.handle}>{req.handle}</p>
                  <p className={styles.status}>{req.mutual} mutual friends</p>
                </div>
                <div className={styles.requestActions}>
                  <button className={styles.acceptBtn}><Check size={16} /></button>
                  <button className={styles.declineBtn}><X size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Safety Alert Banner */}
        <div className={styles.safetyBanner}>
          <ShieldAlert size={20} className={styles.safetyIcon} />
          <div>
            <strong>Look out for your squad</strong>
            <p>If someone is drinking too fast, send them a water nudge!</p>
          </div>
        </div>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}
