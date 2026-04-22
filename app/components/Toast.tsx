"use client";

import { useState, useEffect } from "react";
import styles from "./Toast.module.css";

export default function Toast({ message, duration = 3000, onClose }: { message: string, duration?: number, onClose: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className={styles.toast}>
      {message}
    </div>
  );
}
