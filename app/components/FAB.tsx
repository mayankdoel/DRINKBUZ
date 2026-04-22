"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, X } from "lucide-react";
import { drinkOptions } from "../lib/data";
import Toast from "./Toast";
import styles from "./FAB.module.css";

export default function FAB() {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState("");
  const router = useRouter();

  const handleQuickLog = async (category: string) => {
    setOpen(false);
    try {
      const res = await fetch("/api/drinks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Quick ${category}`,
          category: category.toLowerCase(),
          abv: 5.0,
          volume: 330,
          rating: 0
        })
      });
      if (res.ok) {
        setToast(`Logged ${category}!`);
        router.refresh();
      } else {
        console.error("Failed to quick log");
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <>
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <div className={styles.fabContainer}>
      {open && (
        <div className={styles.backdrop} onClick={() => setOpen(false)} />
      )}

      {open && (
        <div className={styles.quickMenu}>
          <p className={styles.quickTitle}>Quick Log</p>
          <div className={styles.quickGrid}>
            {drinkOptions.map((opt) => (
              <button
                key={opt.category}
                className={styles.quickItem}
                onClick={() => handleQuickLog(opt.category)}
              >
                <span className={styles.quickIcon}>{opt.icon}</span>
                <span className={styles.quickLabel}>{opt.category}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        className={`${styles.fab} ${open ? styles.fabOpen : ""}`}
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close quick log" : "Log a drink"}
      >
        {open ? <X size={26} /> : <Plus size={26} />}
      </button>
    </div>
    </>
  );
}
