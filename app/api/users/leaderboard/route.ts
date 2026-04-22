import { NextResponse } from "next/server";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

export async function GET() {
  try {
    await dbConnect();
    
    const drinks = await Drink.find();
    const userLikes: Record<string, {name: string, username: string, totalLikes: number, level: number}> = {};

    drinks.forEach(d => {
      const u = d.userId.toString();
      if (!userLikes[u]) {
        userLikes[u] = {
          name: d.user?.name || "User",
          username: d.user?.username || "user",
          totalLikes: 0,
          level: 1
        };
      }
      userLikes[u].totalLikes += d.likes || 0;
      userLikes[u].level += Math.floor((d.likes || 0) / 10);
    });

    const leaderboard = Object.values(userLikes)
      .sort((a, b) => b.totalLikes - a.totalLikes)
      .slice(0, 10);

    return NextResponse.json(leaderboard, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch leaderboard" }, { status: 500 });
  }
}
