import { getSessionFromRequest, setSessionCookie } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { TRACKS, type Track } from "@/lib/types";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

type UserDocument = {
  _id: ObjectId;
  username: string;
  track: Track;
  updatedAt: Date;
};

function isTrack(value: string): value is Track {
  return TRACKS.includes(value as Track);
}

export async function PATCH(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { track } = (await request.json()) as { track?: string };
  if (!track || !isTrack(track)) {
    return NextResponse.json({ error: "Invalid track selected." }, { status: 400 });
  }

  const db = await getDb();
  const users = db.collection<UserDocument>("users");

  await users.updateOne(
    { _id: new ObjectId(session.userId) },
    { $set: { track, updatedAt: new Date() } },
  );

  const response = NextResponse.json({
    user: {
      userId: session.userId,
      username: session.username,
      track,
    },
  });

  await setSessionCookie(response, {
    userId: session.userId,
    username: session.username,
    track,
  });

  return response;
}
