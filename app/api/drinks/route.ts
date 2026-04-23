import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";
import { enforceRateLimit } from "@/app/lib/rate-limit";
import { normalizeText, sanitizeOptionalUrl } from "@/app/lib/validation";

const ALLOWED_CATEGORIES = new Set([
  "beer",
  "wine",
  "cocktail",
  "spirit",
  "spirits",
  "shot",
  "non-alcoholic",
  "custom",
]);

type SessionUser = {
  user?: {
    id?: string | null;
    email?: string | null;
  };
} | null;

function resolveSessionUserId(session: SessionUser) {
  if (!session?.user) {
    return null;
  }

  // `id` is attached through NextAuth callbacks; email is the fallback.
  return session.user.id || session.user.email || null;
}

export async function GET() {
  try {
    await dbConnect();
    const drinks = await Drink.find().sort({ createdAt: -1 }).limit(20);
    return NextResponse.json(drinks, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch drinks" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = resolveSessionUserId(session);

    if (!session || !session.user || !userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const rateLimit = enforceRateLimit(`drink:${String(userId)}`, 20, 5 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json({ message: "Too many posts. Please slow down." }, { status: 429 });
    }

    const data = await req.json();
    const normalizedName = normalizeText(data.name, 80);
    const rawCategory = typeof data.category === "string" ? data.category.trim().toLowerCase() : "";
    const normalizedCategory = rawCategory === "spirit" ? "spirits" : rawCategory;
    const normalizedVenue = normalizeText(data.venue, 120);
    const normalizedSquad = normalizeText(data.squad, 120);
    const normalizedImageUrl = sanitizeOptionalUrl(data.imageUrl);
    const normalizedReview = normalizeText(data.review, 500);
    const numericRating = Number(data.rating);
    const numericAbv = Number(data.abv);
    const numericVolume = Number(data.volume);

    if (!normalizedName) {
      return NextResponse.json({ message: "Drink name is required" }, { status: 400 });
    }

    if (!ALLOWED_CATEGORIES.has(normalizedCategory)) {
      return NextResponse.json({ message: "Invalid drink category" }, { status: 400 });
    }

    await dbConnect();

    const newDrink = await Drink.create({
      name: normalizedName,
      category: normalizedCategory,
      abv: Number.isFinite(numericAbv) ? Math.min(Math.max(numericAbv, 0), 100) : 0,
      volume: Number.isFinite(numericVolume) ? Math.min(Math.max(numericVolume, 0), 5000) : 0,
      rating: Number.isFinite(numericRating) && numericRating > 0 ? Math.min(Math.max(numericRating, 1), 5) : undefined,
      venue: normalizedVenue || undefined,
      squad: normalizedSquad || undefined,
      imageUrl: normalizedImageUrl || undefined,
      review: normalizedReview || undefined,
      userId: String(userId),
      user: {
        name: session.user.name || "Guest User",
        username: session.user.name?.toLowerCase().replace(/\s+/g, "") || "user",
      },
    });

    return NextResponse.json(newDrink, { status: 201 });
  } catch (error) {
    console.error("Drink post error:", error);
    return NextResponse.json({ message: "Failed to post drink" }, { status: 500 });
  }
}
