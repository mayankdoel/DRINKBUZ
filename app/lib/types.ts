/* ================================================
   DRINKBUZZ — Type Definitions
   ================================================ */

export type DrinkCategory =
  | "beer"
  | "wine"
  | "spirits"
  | "cocktail"
  | "shot"
  | "non-alcoholic"
  | "custom";

export type MoodTag =
  | "Electric"
  | "Chill"
  | "Competitive"
  | "Romantic"
  | "Curious"
  | "Wild"
  | "Celebratory"
  | "Mellow";

export type SessionVisibility = "public" | "friends" | "private";

export interface Drink {
  id: string;
  name: string;
  brand?: string;
  category: DrinkCategory;
  quantity: number;
  unit: string;
  venue?: string;
  rating?: number;
  notes?: string;
  photo?: string;
  mood?: MoodTag;
  price?: number;
  timestamp: string;
}

export interface Session {
  id: string;
  title: string;
  drinks: Drink[];
  startTime: string;
  endTime?: string;
  venue?: string;
  location?: { lat: number; lng: number };
  visibility: SessionVisibility;
  totalSpend: number;
  totalUnits: number;
  bac?: number;
  participants?: string[];
  xpEarned: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: "milestone" | "social" | "explorer" | "streak" | "special";
  unlockedAt?: string;
  locked: boolean;
  progress?: number;
  total?: number;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatar?: string;
  city: string;
  joinedAt: string;
  level: number;
  xp: number;
  xpToNext: number;
  title: string;
  totalDrinks: number;
  totalSessions: number;
  totalVenues: number;
  currentStreak: number;
  longestStreak: number;
  badges: Badge[];
  favouriteDrink: string;
  favouriteVenue: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  username: string;
  avatar?: string;
  xp: number;
  streak: number;
  level: number;
  change: "up" | "down" | "same";
}

export interface FeedItem {
  id: string;
  userId: string;
  name: string;
  username: string;
  avatar?: string;
  type: "drink_log" | "badge_unlock" | "session_complete" | "streak" | "challenge";
  venue?: string;
  drink?: string;
  drinkCategory?: DrinkCategory;
  xp?: number;
  badge?: string;
  mood?: MoodTag;
  rating?: number;
  photo?: string;
  imageUrl?: string;
  squad?: string;
  review?: string;
  likes: number;
  comments: number;
  commentList?: {
    id: string;
    name: string;
    username: string;
    text: string;
    createdAt: string;
  }[];
  liked: boolean;
  timestamp: string;
}

export interface SafetyData {
  bac: number;
  drinksToday: number;
  dailyLimit: number;
  waterReminder: boolean;
  paceWarning: boolean;
  lastDrinkTime?: string;
  weight: number;
  gender: "male" | "female";
}

export interface AnalyticsData {
  sessionsThisMonth: number;
  spendThisMonth: number;
  drinksThisMonth: number;
  newDrinksTried: number;
  avgSessionLength: string;
  topCategory: DrinkCategory;
  weeklyData: { day: string; drinks: number; spend: number }[];
  monthlyData: { month: string; drinks: number; spend: number }[];
  categoryBreakdown: { category: DrinkCategory; count: number; percentage: number }[];
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  rating: number;
  reviewCount: number;
  category: string;
  priceLevel: number;
  distance?: string;
  happyHour?: string;
  photo?: string;
}
