import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import mongoose from "mongoose";
import { authOptions } from "@/app/lib/auth";
import dbConnect from "@/app/lib/mongodb";
import Drink from "@/app/lib/models/Drink";
import { enforceRateLimit } from "@/app/lib/rate-limit";
import { normalizeText } from "@/app/lib/validation";

type SessionUser = {
  user?: {
    id?: string | null;
    email?: string | null;
    name?: string | null;
  };
} | null;

function resolveSessionUserId(session: SessionUser) {
  if (!session?.user) {
    return null;
  }

  return session.user.id || session.user.email || null;
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    const userId = resolveSessionUserId(session);

    if (!session || !session.user || !userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const rateLimit = enforceRateLimit(`comment:${String(userId)}`, 30, 10 * 60 * 1000);
    if (!rateLimit.allowed) {
      return NextResponse.json({ message: "Too many comments. Please slow down." }, { status: 429 });
    }

    const { id, text } = await req.json();
    const normalizedText = normalizeText(text, 280);

    if (!id || !mongoose.Types.ObjectId.isValid(String(id))) {
      return NextResponse.json({ message: "Invalid drink id" }, { status: 400 });
    }

    if (!normalizedText) {
      return NextResponse.json({ message: "Comment cannot be empty" }, { status: 400 });
    }

    await dbConnect();

    const drink = await Drink.findById(id);

    if (!drink) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const comment = {
      userId: String(userId),
      user: {
        name: session.user.name || "Guest User",
        username: session.user.name?.toLowerCase().replace(/\s+/g, "") || "user",
      },
      text: normalizedText,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    drink.comments.push(comment);
    await drink.save();

    const savedComment = drink.comments[drink.comments.length - 1];

    return NextResponse.json(
      {
        comment: {
          id: String(savedComment._id),
          name: savedComment.user?.name || "Guest User",
          username: savedComment.user?.username || "user",
          text: savedComment.text,
          createdAt: savedComment.createdAt,
        },
        commentsCount: drink.comments.length,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Comment post error:", error);
    return NextResponse.json({ message: "Failed to post comment" }, { status: 500 });
  }
}
