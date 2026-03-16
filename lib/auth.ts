import { Track } from "@/lib/types";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export type SessionUser = {
  userId: string;
  username: string;
  track: Track;
};

type SessionPayload = {
  sub: string;
  username: string;
  track: Track;
};

const rawSecret = process.env.AUTH_SECRET ?? "dev-secret-change-me";
const secret = new TextEncoder().encode(rawSecret);

export const SESSION_COOKIE = "planner_session";

export async function createSessionToken(user: SessionUser): Promise<string> {
  return new SignJWT({ username: user.username, track: user.track })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.userId)
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);
}

export async function verifySessionToken(
  token: string,
): Promise<SessionUser | null> {
  try {
    const { payload } = await jwtVerify<SessionPayload>(token, secret);

    if (!payload.sub || !payload.username || !payload.track) {
      return null;
    }

    return {
      userId: payload.sub,
      username: payload.username,
      track: payload.track,
    };
  } catch {
    return null;
  }
}

export async function getSessionFromRequest(
  request: NextRequest,
): Promise<SessionUser | null> {
  const token = request.cookies.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function getSessionFromCookies(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return verifySessionToken(token);
}

export async function setSessionCookie(
  response: NextResponse,
  user: SessionUser,
): Promise<void> {
  const token = await createSessionToken(user);

  response.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}
