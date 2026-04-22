"use client";

import TopNav from "../components/TopNav";
import BottomNav from "../components/BottomNav";
import FAB from "../components/FAB";
import { nearbyVenues } from "../lib/data";
import {
  MapPin,
  Star,
  Clock,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Navigation,
} from "lucide-react";
import styles from "./page.module.css";

const priceLabel = (level: number) => "₹".repeat(level);

export default function VenuesPage() {
  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <span className="label">Discover</span>
            <h1 className={styles.title}>Nearby Venues</h1>
          </div>
        </div>

        {/* Search */}
        <div className={styles.searchRow}>
          <div className={styles.searchInput}>
            <Search size={18} className={styles.searchIcon} />
            <input
              type="text"
              placeholder="Search bars, pubs, lounges..."
              className={styles.input}
            />
          </div>
          <button className={styles.filterBtn}>
            <SlidersHorizontal size={18} />
            Filters
          </button>
        </div>

        {/* Category pills */}
        <div className={styles.categories}>
          <button className={`${styles.catPill} ${styles.catActive}`}>All</button>
          <button className={styles.catPill}>Rooftop Bars</button>
          <button className={styles.catPill}>Craft Beer</button>
          <button className={styles.catPill}>Cocktail Lounges</button>
          <button className={styles.catPill}>Pubs</button>
          <button className={styles.catPill}>Nightclubs</button>
        </div>

        {/* Map placeholder */}
        <div className={styles.mapCard}>
          <div className={styles.mapPlaceholder}>
            <Navigation size={32} className={styles.mapNavIcon} />
            <h3>Map View</h3>
            <p>Interactive venue map powered by Google Maps</p>
          </div>
        </div>

        {/* Venue List */}
        <div className={styles.venueList}>
          {nearbyVenues.map((venue, i) => (
            <article
              key={venue.id}
              className={styles.venueCard}
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className={styles.venueLeft}>
                <div className={styles.venueAvatar}>
                  <MapPin size={20} />
                </div>
                <div className={styles.venueInfo}>
                  <h3>{venue.name}</h3>
                  <p className={styles.venueAddress}>{venue.address}</p>
                  <div className={styles.venueMeta}>
                    <span className={styles.venueRating}>
                      <Star size={14} fill="var(--amber)" stroke="var(--amber)" />
                      {venue.rating}
                      <span className={styles.reviewCount}>
                        ({venue.reviewCount})
                      </span>
                    </span>
                    <span className={styles.venueCat}>{venue.category}</span>
                    <span className={styles.venuePrice}>
                      {priceLabel(venue.priceLevel)}
                    </span>
                  </div>
                </div>
              </div>
              <div className={styles.venueRight}>
                {venue.happyHour && (
                  <div className={styles.happyHour}>
                    <Clock size={13} />
                    {venue.happyHour}
                  </div>
                )}
                {venue.distance && (
                  <span className={styles.distance}>{venue.distance}</span>
                )}
                <ChevronRight size={18} className={styles.chevron} />
              </div>
            </article>
          ))}
        </div>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}
