import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

export async function GET() {
  try {
    await dbConnect();
    
    const drinks = await Drink.find();
    const venueMap: Record<string, {name: string, checkins: number, rating: number}> = {};

    drinks.forEach(d => {
      if (d.venue) {
        if (!venueMap[d.venue]) {
          venueMap[d.venue] = { name: d.venue, checkins: 0, rating: 0 };
        }
        venueMap[d.venue].checkins++;
        venueMap[d.venue].rating += d.rating || 0;
      }
    });

    const venues = Object.values(venueMap).map(v => ({
      ...v,
      rating: v.checkins > 0 ? (v.rating / v.checkins).toFixed(1) : "0.0",
      distance: "1.2 km",
      tags: ["Trending", "Near You"]
    })).sort((a, b) => b.checkins - a.checkins).slice(0, 10);

    return NextResponse.json(venues, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch venues" }, { status: 500 });
  }
}
