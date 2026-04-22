import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id, like } = await req.json();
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
