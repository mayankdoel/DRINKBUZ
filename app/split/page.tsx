"use client";

import { useState } from "react";
import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import FAB from "../components/FAB";
import { Receipt, Users, Plus, ScanLine, Calculator, IndianRupee } from "lucide-react";
import styles from "./page.module.css";

interface Friend {
  id: string;
  name: string;
  amount: number;
}

export default function SplitPage() {
  const [totalAmount, setTotalAmount] = useState<string>("");
  const [friends, setFriends] = useState<Friend[]>([
    { id: "1", name: "You", amount: 0 },
    { id: "2", name: "Alex", amount: 0 },
    { id: "3", name: "Sam", amount: 0 },
  ]);

  const handleSplitEvenly = () => {
    const total = parseFloat(totalAmount);
    if (isNaN(total) || total <= 0) return;
    
    const perPerson = total / friends.length;
    setFriends(friends.map(f => ({ ...f, amount: perPerson })));
  };

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="label">Squad Tools</span>
            <h1 className={styles.title}>Split the Bill</h1>
          </div>
          <button className={styles.scanBtn}>
            <ScanLine size={18} />
            Scan Receipt
          </button>
        </div>

        {/* Amount Input */}
        <div className={styles.amountCard}>
          <p className={styles.amountLabel}>Total Bill Amount</p>
          <div className={styles.amountInputWrapper}>
            <IndianRupee size={32} className={styles.currencyIcon} />
            <input
              type="number"
              placeholder="0.00"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              className={styles.amountInput}
            />
          </div>
        </div>

        {/* Action Bar */}
        <div className={styles.actionBar}>
          <button className={styles.actionBtn} onClick={handleSplitEvenly}>
            <Calculator size={18} />
            Split Evenly
          </button>
          <button className={styles.actionBtnOutline}>
            <Receipt size={18} />
            Itemize
          </button>
        </div>

        {/* Friends List */}
        <div className={styles.friendsSection}>
          <div className={styles.friendsHeader}>
            <h3>
              <Users size={20} /> Splitting with
            </h3>
            <button className={styles.addFriendBtn}>
              <Plus size={16} /> Add
            </button>
          </div>

          <div className={styles.friendsList}>
            {friends.map((friend, i) => (
              <div
                key={friend.id}
                className={styles.friendCard}
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className={styles.friendInfo}>
                  <div className={styles.friendAvatar}>{friend.name[0]}</div>
                  <strong>{friend.name}</strong>
                </div>
                <div className={styles.friendAmount}>
                  <span>₹</span>
                  <input 
                    type="number" 
                    value={friend.amount > 0 ? friend.amount.toFixed(2) : ""} 
                    placeholder="0.00"
                    readOnly
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Settle Up Button */}
        <button className={styles.settleBtn}>
          Request ₹{totalAmount || "0"} <ChevronRight size={18} />
        </button>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}

function ChevronRight({ size, className }: { size: number, className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m9 18 6-6-6-6"/></svg>
}
