import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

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
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const data = await req.json();
    await dbConnect();

    // @ts-ignore
    const userId = session.user.id || session.user.email;

    const newDrink = await Drink.create({
      ...data,
      userId,
      user: {
        name: session.user.name,
        username: session.user.name?.toLowerCase().replace(/\s+/g, "") || "user",
      }
    });

    return NextResponse.json(newDrink, { status: 201 });
  } catch (error) {
    console.error("Drink post error:", error);
    return NextResponse.json({ message: "Failed to post drink" }, { status: 500 });
  }
}
