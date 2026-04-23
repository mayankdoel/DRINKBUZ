"use client";

import { useEffect, useState } from "react";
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

const priceLabel = (level: number) => "â‚¹".repeat(level);

type VenueCardData = {
  id: string;
  name: string;
  address: string;
  rating: number;
  reviewCount: number;
  category: string;
  priceLevel: number;
  distance?: string;
  happyHour?: string;
};

export default function VenuesPage() {
  const [activeCat, setActiveCat] = useState("All");
  const [venues, setVenues] = useState<VenueCardData[]>(nearbyVenues);

  const categories = ["All", "Rooftop Bar", "Craft Beer Bar", "Cocktail Lounge", "Pub & Grill", "Nightclub & Bar"];

  useEffect(() => {
    fetch("/api/venues")
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data) || data.length === 0) {
          return;
        }

        const mappedVenues = data.map((venue, index) => ({
          id: `db-venue-${index}`,
          name: venue.name || "Unnamed Venue",
          address: venue.address || "Address not added yet",
          rating: typeof venue.rating === "number" ? venue.rating : 0,
          reviewCount: typeof venue.reviewCount === "number" ? venue.reviewCount : 0,
          category: venue.category || "Popular Spot",
          priceLevel: typeof venue.priceLevel === "number" ? venue.priceLevel : 2,
          distance: venue.distance || "1.2 km",
          happyHour: venue.happyHour || undefined,
        }));

        setVenues(mappedVenues);
      })
      .catch((error) => {
        console.error("Failed to fetch venues", error);
      });
  }, []);

  const filteredVenues = activeCat === "All"
    ? venues
    : venues.filter((v) => v.category === activeCat);

  return (
    <div className="app-shell">
      <TopNav />
      <main className={styles.main}>
        <div className={styles.header}>
          <div>
            <span className="label">Discover</span>
            <h1 className={styles.title}>Nearby Venues</h1>
          </div>
        </div>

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

        <div className={styles.categories}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.catPill} ${activeCat === cat ? styles.catActive : ""}`}
              onClick={() => setActiveCat(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.mapCard}>
          <div className={styles.mapPlaceholder}>
            <Navigation size={32} className={styles.mapNavIcon} />
            <h3>Map View</h3>
            <p>Interactive venue map powered by Google Maps</p>
          </div>
        </div>

        <div className={styles.venueList}>
          {filteredVenues.length > 0 ? filteredVenues.map((venue, i) => (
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
          )) : (
            <div style={{ padding: "40px", textAlign: "center", color: "var(--text-tertiary)" }}>
              No venues found for this category.
            </div>
          )}
        </div>
      </main>
      <FAB />
      <BottomNav />
    </div>
  );
}
