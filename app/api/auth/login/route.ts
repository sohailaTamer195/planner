import { setSessionCookie } from "@/lib/auth";
import { type Track } from "@/lib/types";
import { compare } from "bcryptjs";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type UserDocument = {
  _id?: ObjectId;
  username: string;
  passwordHash: string;
  track: Track;
};

function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

export async function POST(request: Request) {
  const { username, password } = (await request.json()) as {
    username?: string;
    password?: string;
  };

  const normalizedUsername = normalizeUsername(username ?? "");

  if (!normalizedUsername || !password) {
    return NextResponse.json(
      { error: "Username and password are required." },
      { status: 400 },
    );
  }

  const db = await getDb();
  const users = db.collection<UserDocument>("users");
  const user = await users.findOne({ username: normalizedUsername });

  if (!user || !user._id) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const passwordMatch = await compare(password, user.passwordHash);
  if (!passwordMatch) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const response = NextResponse.json({
    user: {
      userId: user._id.toString(),
      username: user.username,
      track: user.track,
    },
  });

  await setSessionCookie(response, {
    userId: user._id.toString(),
    username: user.username,
    track: user.track,
  });

  return response;
}
