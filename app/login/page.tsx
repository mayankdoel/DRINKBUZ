"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ChevronRight, ShieldAlert, Mail, Lock, User } from "lucide-react";
import styles from "./page.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<"age-gate" | "auth">("age-gate");
  const [isLogin, setIsLogin] = useState(true);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleGoogle = () => {
    setIsLoading(true);
    signIn("google", { callbackUrl: "/" });
  };

  const handleCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (!isLogin) {
      // Register
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();
        if (!res.ok) {
          setError(data.message || "Registration failed");
          setIsLoading(false);
          return;
        }

        // Login after register
        const signInRes = await signIn("credentials", {
          redirect: false,
          email,
          password,
        });

        if (signInRes?.error) {
          setError(signInRes.error);
        } else {
          router.push("/");
          router.refresh();
        }
      } catch (err) {
        setError("An unexpected error occurred");
      }
    } else {
      // Login
      const signInRes = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (signInRes?.error) {
        setError(signInRes.error);
      } else {
        router.push("/");
        router.refresh();
      }
    }
    setIsLoading(false);
  };

  return (
    <div className={styles.container}>
      {/* Background elements */}
      <div className={styles.orbOne} />
      <div className={styles.orbTwo} />
      <div className={styles.orbThree} />
      
      {/* Beer Animation */}
      <div className={styles.beerAnimation}>
        <div className={styles.beerGlass}>
          <div className={styles.beerLiquid}>
            <div className={styles.bubbles}></div>
          </div>
          <div className={styles.foam}></div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.logoSection}>
          <div className={styles.logoIcon}>🍺</div>
          <h1 className={styles.logoText}>DRINKBUZZ</h1>
          <p className={styles.tagline}>Track. Share. Celebrate.</p>
        </div>

        <div className={`${styles.card} ${step === "auth" ? styles.cardActive : ""}`}>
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
                onClick={() => setStep("auth")}
              >
                Proceed to Login <ChevronRight size={18} />
              </button>
            </div>
          ) : (
            <div className={styles.stepContent}>
              <h2>{isLogin ? "Welcome Back" : "Create Account"}</h2>
              <p className={styles.desc}>Sign in to sync your sessions and climb the leaderboard.</p>

              {error && <div className={styles.errorBanner}>{error}</div>}

              <form className={styles.authForm} onSubmit={handleCredentials}>
                {!isLogin && (
                  <div className={styles.inputGroup}>
                    <User size={18} className={styles.inputIcon} />
                    <input 
                      type="text" 
                      placeholder="Full Name" 
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required={!isLogin}
                    />
                  </div>
                )}
                <div className={styles.inputGroup}>
                  <Mail size={18} className={styles.inputIcon} />
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className={styles.inputGroup}>
                  <Lock size={18} className={styles.inputIcon} />
                  <input 
                    type="password" 
                    placeholder="Password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className={styles.primaryBtn} disabled={isLoading}>
                  {isLoading ? "Processing..." : isLogin ? "Sign In" : "Sign Up"}
                </button>
              </form>

              <div className={styles.authToggle}>
                <span onClick={() => setIsLogin(!isLogin)}>
                  {isLogin ? "Need an account? Sign Up" : "Already have an account? Sign In"}
                </span>
              </div>

              <div className={styles.divider}>
                <span>or</span>
              </div>

              <div className={styles.loginMethods}>
                <button 
                  className={styles.socialBtn} 
                  onClick={handleGoogle}
                  disabled={isLoading}
                  type="button"
                >
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>
                  Continue with Google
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
