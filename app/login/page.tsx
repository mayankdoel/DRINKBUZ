"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Smartphone, Wine, GlassWater, ShieldAlert } from "lucide-react";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"age-gate" | "login">("age-gate");
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (method: string) => {
    setIsLoading(true);
    // Simulate login delay
    setTimeout(() => {
      router.push("/");
    }, 1200);
  };

  return (
    <div className={styles.container}>
      {/* Background elements */}
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <div className={styles.orbThree} />

      <div className={styles.content}>
        <div className={styles.logoSection}>
          <div className={styles.logoIcon}>🍺</div>
          <h1 className={styles.logoText}>DRINKBUZZ</h1>
          <p className={styles.tagline}>Track. Share. Celebrate.</p>
        </div>

        <div className={`${styles.card} ${step === "login" ? styles.cardActive : ""}`}>
          {step === "age-gate" ? (
            <div className={styles.stepContent}>
              <div className={styles.iconWrapper}>
                <ShieldAlert size={32} className={styles.alertIcon} />
              </div>
              <h2>Age Verification</h2>
              <p className={styles.desc}>
                DRINKBUZZ is a responsible drinking companion. You must be of legal drinking age in your country to proceed.
              </p>

              <div className={styles.checkboxWrapper} onClick={() => setAgeConfirmed(!ageConfirmed)}>
                <div className={`${styles.checkbox} ${ageConfirmed ? styles.checked : ""}`}>
                  {ageConfirmed && <div className={styles.checkMark} />}
                </div>
                <span>I confirm I am 21 years of age or older.</span>
              </div>

              <button
                className={`${styles.primaryBtn} ${!ageConfirmed ? styles.disabled : ""}`}
                disabled={!ageConfirmed}
                onClick={() => setStep("login")}
              >
                Proceed to Login <ChevronRight size={18} />
              </button>
            </div>
          ) : (
            <div className={styles.stepContent}>
              <h2>Welcome to the Club</h2>
              <p className={styles.desc}>Sign in to sync your sessions, earn badges, and climb the leaderboard.</p>

              <div className={styles.loginMethods}>
                <button 
                  className={styles.socialBtn} 
                  onClick={() => handleLogin("apple")}
                  disabled={isLoading}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>
                  Continue with Apple
                </button>
                <button 
                  className={styles.socialBtn} 
                  onClick={() => handleLogin("google")}
                  disabled={isLoading}
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                  Continue with Google
                </button>
                <div className={styles.divider}>
                  <span>or</span>
                </div>
                <button 
                  className={styles.phoneBtn}
                  onClick={() => handleLogin("phone")}
                  disabled={isLoading}
                >
                  <Smartphone size={20} />
                  Continue with Phone
                </button>
              </div>

              <p className={styles.terms}>
                By signing in, you agree to our Terms of Service and Privacy Policy. Always drink responsibly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
