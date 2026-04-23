import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

export async function GET() {
  try {
    await dbConnect();
    
    const drinks = await Drink.find();
    const venueMap: Record<string, {name: string, checkins: number, ratingTotal: number, reviewCount: number}> = {};

    drinks.forEach(d => {
      if (d.venue) {
        if (!venueMap[d.venue]) {
          venueMap[d.venue] = { name: d.venue, checkins: 0, ratingTotal: 0, reviewCount: 0 };
        }
        venueMap[d.venue].checkins++;
        if (typeof d.rating === "number" && d.rating > 0) {
          venueMap[d.venue].ratingTotal += d.rating;
          venueMap[d.venue].reviewCount++;
        }
      }
    });

    const venues = Object.values(venueMap).map(v => ({
      name: v.name,
      checkins: v.checkins,
      reviewCount: v.reviewCount,
      rating: v.reviewCount > 0 ? Number((v.ratingTotal / v.reviewCount).toFixed(1)) : 0,
      distance: "1.2 km",
      tags: ["Trending", "Near You"]
    })).sort((a, b) => b.checkins - a.checkins).slice(0, 10);

    return NextResponse.json(venues, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch venues" }, { status: 500 });
  }
}
