import { setSessionCookie } from "@/lib/auth";
import { TRACKS, type Track } from "@/lib/types";
import { hash } from "bcryptjs";
import { ObjectId } from "mongodb";
import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

type UserDocument = {
  _id?: ObjectId;
  username: string;
  passwordHash: string;
  track: Track;
  createdAt: Date;
  updatedAt: Date;
};

function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

function isTrack(value: string): value is Track {
  return TRACKS.includes(value as Track);
}

export async function POST(request: Request) {
  const { username, password, track } = (await request.json()) as {
    username?: string;
    password?: string;
    track?: string;
  };

  const normalizedUsername = normalizeUsername(username ?? "");

  if (!normalizedUsername || normalizedUsername.length < 3) {
    return NextResponse.json(
      { error: "Username must be at least 3 characters." },
      { status: 400 },
    );
  }

  if (!password || password.length < 6) {
    return NextResponse.json(
      { error: "Password must be at least 6 characters." },
      { status: 400 },
    );
  }

  if (!track || !isTrack(track)) {
    return NextResponse.json({ error: "Invalid track selected." }, { status: 400 });
  }

  const db = await getDb();
  const users = db.collection<UserDocument>("users");

  const existing = await users.findOne({ username: normalizedUsername });
  if (existing) {
    return NextResponse.json(
      { error: "Username is already in use." },
      { status: 409 },
    );
  }

  const passwordHash = await hash(password, 12);
  const now = new Date();

  const result = await users.insertOne({
    username: normalizedUsername,
    passwordHash,
    track,
    createdAt: now,
    updatedAt: now,
  });

  const response = NextResponse.json({
    user: {
      userId: result.insertedId.toString(),
      username: normalizedUsername,
      track,
    },
  });

  await setSessionCookie(response, {
    userId: result.insertedId.toString(),
    username: normalizedUsername,
    track,
  });

  return response;
}
