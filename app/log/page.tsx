"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import TopNav from "../components/TopNav";
import Toast from "../components/Toast";
import { 
  Beer, 
  Wine, 
  Martini, 
  MapPin, 
  Users, 
  Image as ImageIcon,
  Check,
  ChevronLeft,
  Star
} from "lucide-react";
import styles from "./page.module.css";

const CATEGORIES = [
  { id: "beer", name: "Beer", icon: Beer },
  { id: "wine", name: "Wine", icon: Wine },
  { id: "cocktail", name: "Cocktail", icon: Martini },
  { id: "spirit", name: "Spirit", icon: Beer },
];

export default function LogDrinkPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [category, setCategory] = useState("beer");
  const [name, setName] = useState("");
  const [abv, setAbv] = useState("");
  const [volume, setVolume] = useState("");
  const [rating, setRating] = useState(0);
  const [venue, setVenue] = useState("");
  const [squad, setSquad] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [review, setReview] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const requestedCategory = searchParams.get("category");

    if (!requestedCategory) {
      return;
    }

    const normalizedCategory = requestedCategory.toLowerCase();
    const validCategory = CATEGORIES.some((item) => item.id === normalizedCategory)
      ? normalizedCategory
      : null;

    if (validCategory) {
      setCategory(validCategory);
    }
  }, [searchParams]);

  const handleLog = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const trimmedName = name.trim();
    const trimmedVenue = venue.trim();
    const trimmedSquad = squad.trim();
    const trimmedImageUrl = imageUrl.trim();
    const trimmedReview = review.trim();

    try {
      const res = await fetch("/api/drinks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          category,
          abv: parseFloat(abv) || 0,
          volume: parseFloat(volume) || 0,
          rating,
          venue: trimmedVenue,
          squad: trimmedSquad,
          imageUrl: trimmedImageUrl,
          review: trimmedReview
        })
      });

      if (res.ok) {
        setToast("Drink posted successfully.");
        router.push("/");
        router.refresh();
      } else if (res.status === 401) {
        setToast("Please sign in to post.");
        router.push("/login");
      } else {
        const data = await res.json().catch(() => null);
        setToast(data?.message || "Failed to log drink");
      }
    } catch (err) {
      setToast("Error logging drink");
    }
    setIsSubmitting(false);
  };

  return (
    <div className="app-shell">
      {toast && <Toast message={toast} onClose={() => setToast("")} />}
      <TopNav />
      <main className={styles.main}>
        <div className={styles.header}>
          <button className={styles.backBtn} onClick={() => router.back()}>
            <ChevronLeft size={24} />
          </button>
          <h1 className={styles.title}>Log a Drink</h1>
          <div style={{ width: 24 }} /> {/* Spacer */}
        </div>

        <form className={styles.form} onSubmit={handleLog}>
          {/* Category */}
          <div className={styles.section}>
            <label className={styles.label}>Category</label>
            <div className={styles.categoryGrid}>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  type="button"
                  className={`${styles.catCard} ${category === cat.id ? styles.catActive : ""}`}
                  onClick={() => setCategory(cat.id)}
                >
                  <cat.icon size={24} className={styles.catIcon} />
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Drink Details */}
          <div className={styles.section}>
            <label className={styles.label}>What are you drinking?</label>
            <input 
              type="text" 
              placeholder="e.g. Guinness, Margarita..." 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={styles.input}
              required
            />
          </div>

          <div className={styles.rowGrid}>
            <div className={styles.section}>
              <label className={styles.label}>ABV (%)</label>
              <input 
                type="number" 
                step="0.1" 
                placeholder="5.0" 
                value={abv}
                onChange={(e) => setAbv(e.target.value)}
                className={styles.input} 
              />
            </div>
            <div className={styles.section}>
              <label className={styles.label}>Volume (ml)</label>
              <input 
                type="number" 
                placeholder="500" 
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className={styles.input} 
              />
            </div>
          </div>

          {/* Rating */}
          <div className={styles.section}>
            <label className={styles.label}>Rating</label>
            <div className={styles.ratingStars}>
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  type="button"
                  className={styles.starBtn}
                  onClick={() => setRating(star)}
                >
                  <Star 
                    size={32} 
                    fill={star <= rating ? "var(--amber)" : "transparent"} 
                    color={star <= rating ? "var(--amber)" : "var(--border-hover)"} 
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Review */}
          <div className={styles.section}>
            <label className={styles.label}>Review & Notes</label>
            <textarea 
              placeholder="Tell us about the place and the drink..." 
              value={review}
              onChange={(e) => setReview(e.target.value)}
              className={styles.input}
              rows={3}
              style={{ resize: "vertical", minHeight: "80px", padding: "12px", fontFamily: "inherit", width: "100%", boxSizing: "border-box" }}
            />
          </div>

          {/* Tags */}
          <div className={styles.section}>
            <label className={styles.label}>Tag Details</label>
            <div className={styles.tagList}>
              <div className={styles.inputGroup}>
                <MapPin size={18} className={styles.inputIcon} />
                <input 
                  type="text" 
                  placeholder="Add Venue (e.g. Hop Haus)" 
                  value={venue}
                  onChange={(e) => setVenue(e.target.value)}
                  className={styles.inputWithIcon}
                />
              </div>
              <div className={styles.inputGroup}>
                <Users size={18} className={styles.inputIcon} />
                <input 
                  type="text" 
                  placeholder="Tag Squad (e.g. @alex, @sam)" 
                  value={squad}
                  onChange={(e) => setSquad(e.target.value)}
                  className={styles.inputWithIcon}
                />
              </div>
              <div className={styles.inputGroup}>
                <ImageIcon size={18} className={styles.inputIcon} />
                <input 
                  type="text" 
                  placeholder="Image URL" 
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className={styles.inputWithIcon}
                />
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className={styles.submitSection}>
            <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
              <Check size={20} />
              {isSubmitting ? "Logging..." : "Log It!"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
