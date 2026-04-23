import type { AuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import GoogleProvider from "next-auth/providers/google";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "@/app/lib/mongodb";
import User from "@/app/lib/models/User";
import { normalizeEmail } from "@/app/lib/validation";

const hasGoogleProvider =
  Boolean(process.env.GOOGLE_CLIENT_ID) && Boolean(process.env.GOOGLE_CLIENT_SECRET);

const providers = [];

if (hasGoogleProvider) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    })
  );
}

providers.push(
  CredentialsProvider({
    name: "credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const email = normalizeEmail(credentials?.email);
      const password = typeof credentials?.password === "string" ? credentials.password : "";

      if (!email || !password) {
        throw new Error("Invalid credentials");
      }

      await dbConnect();

      const user = await User.findOne({ email }).select("+password");

      if (!user || !user.password) {
        throw new Error("Invalid credentials");
      }

      const isCorrectPassword = await bcrypt.compare(
        password,
        user.password
      );

      if (!isCorrectPassword) {
        throw new Error("Invalid credentials");
      }

      return {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      };
    },
  })
);

export const authOptions: AuthOptions = {
  providers,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }): Promise<JWT> {
      if (user?.id) {
        token.id = user.id;
      }

      if (!token.id && token.sub) {
        token.id = token.sub;
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = String(token.id);
      }

      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
