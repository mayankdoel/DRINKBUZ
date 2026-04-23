import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/app/lib/mongodb";
import User from "@/app/lib/models/User";
import { enforceRateLimit } from "@/app/lib/rate-limit";
import { isValidEmail, normalizeDisplayName, normalizeEmail, normalizeUsernameSeed } from "@/app/lib/validation";

export async function POST(req: Request) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for") || "local";
    const ip = forwardedFor.split(",")[0]?.trim() || "local";
    const rateLimit = enforceRateLimit(`register:${ip}`, 5, 10 * 60 * 1000);

    if (!rateLimit.allowed) {
      return NextResponse.json(
        { message: "Too many registration attempts. Please try again later." },
        { status: 429 }
      );
    }

    const { name, email, password } = await req.json();
    const normalizedName = normalizeDisplayName(name);
    const normalizedEmail = normalizeEmail(email);
    const normalizedPassword = typeof password === "string" ? password : "";

    if (!normalizedName || !normalizedEmail || !normalizedPassword) {
      return NextResponse.json(
        { message: "Please fill all fields" },
        { status: 400 }
      );
    }

    if (!isValidEmail(normalizedEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    if (normalizedPassword.length < 8) {
      return NextResponse.json(
        { message: "Password must be at least 8 characters long" },
        { status: 400 }
      );
    }

    await dbConnect();

    // Check for duplicate
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { message: "User already exists with this email" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(normalizedPassword, 12);
    const username = `${normalizeUsernameSeed(normalizedName)}${Math.floor(Math.random() * 1000)}`;

    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      password: hashedPassword,
      username,
    });

    return NextResponse.json(
      { message: "User registered successfully", user: { email: user.email, name: user.name } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { message: "An error occurred while registering the user" },
      { status: 500 }
    );
  }
}
