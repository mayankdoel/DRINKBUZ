import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/lib/auth";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";
import mongoose from "mongoose";
import { enforceRateLimit } from "@/app/lib/rate-limit";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, like } = await req.json();
    if (typeof like !== "boolean") {
      return NextResponse.json({ message: "Invalid like payload" }, { status: 400 });
    }

    const rateLimit = enforceRateLimit(`like:${session.user.id || session.user.email || "user"}`, 60, 5 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json({ message: "Too many like requests. Please slow down." }, { status: 429 });
    }

    if (!id || !mongoose.Types.ObjectId.isValid(String(id))) {
      return NextResponse.json({ message: "Invalid drink id" }, { status: 400 });
    }

    await dbConnect();

    const drink = await Drink.findById(id);
    if (!drink) return NextResponse.json({ message: "Not found" }, { status: 404 });

    drink.likes = like ? drink.likes + 1 : Math.max(0, drink.likes - 1);
    await drink.save();

    return NextResponse.json({ likes: drink.likes }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Failed to update like" }, { status: 500 });
  }
}
