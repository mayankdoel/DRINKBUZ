import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    // @ts-ignore
    const userId = session.user.id || session.user.email;

    const drinks = await Drink.find({ userId });
    
    const stats = {
      totalDrinks: drinks.length,
      totalSessions: new Set(drinks.map(d => new Date(d.createdAt).toDateString())).size,
      totalVenues: new Set(drinks.map(d => d.venue).filter(v => v)).size,
    };

    return NextResponse.json(stats, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch stats" }, { status: 500 });
  }
}
