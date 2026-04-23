import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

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

  return session.user.id || session.user.email || null;
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    const userId = resolveSessionUserId(session);

    if (!session || !session.user || !userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const drinks = await Drink.find({ userId: String(userId) });
    
    const stats = {
      totalDrinks: drinks.length,
      totalSessions: new Set(drinks.map((d) => new Date(d.createdAt).toDateString())).size,
      totalVenues: new Set(drinks.map((d) => d.venue).filter((v) => v)).size,
    };

    return NextResponse.json(stats, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to fetch stats" }, { status: 500 });
  }
}
