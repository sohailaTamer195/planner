"use client";

import { TRACKS, type Track } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type AuthMode = "login" | "signup";

export default function Home() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [track, setTrack] = useState<Track>("Mathematics");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function checkSession() {
      const response = await fetch("/api/auth/me", { cache: "no-store" });
      if (response.ok) {
        router.replace("/dashboard");
      }
    }

    void checkSession();
  }, [router]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
    const payload =
      mode === "login"
        ? { username, password }
        : { username, password, track };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Something went wrong.");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Could not connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-warm-sand text-charcoal">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -top-16 left-[-120px] h-72 w-72 rounded-full bg-terracotta/20 blur-3xl" />
        <div className="absolute right-[-130px] top-24 h-80 w-80 rounded-full bg-muted-clay/25 blur-3xl" />
      </div>

      <main className="relative mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-8 px-5 py-10 md:px-10 lg:grid-cols-[1.2fr_1fr]">
        <section className="space-y-5">
          <p className="inline-flex rounded-full bg-terracotta px-4 py-1 text-xs font-bold tracking-[0.16em] text-warm-sand">
            THANAWEYA AMMA
          </p>
          <h1 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">
            Plan Your Week.
            <span className="block text-muted-clay">Study With Consistency.</span>
          </h1>
          <p className="max-w-xl text-base leading-7 text-charcoal/85 md:text-lg">
            Log in or create an account, choose your track, then organize tasks by day,
            mark completed work, and move unfinished tasks to stay on schedule.
          </p>
        </section>

        <section className="rounded-3xl border border-muted-clay/35 bg-[#fff7ec] p-6 shadow-[0_15px_40px_rgba(30,28,26,0.12)] md:p-7">
          <div className="mb-5 flex rounded-xl bg-warm-sand p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`w-1/2 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                mode === "login"
                  ? "bg-charcoal text-warm-sand"
                  : "text-charcoal/75 hover:bg-charcoal/10"
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`w-1/2 rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
                mode === "signup"
                  ? "bg-charcoal text-warm-sand"
                  : "text-charcoal/75 hover:bg-charcoal/10"
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label htmlFor="username" className="mb-1 block text-sm font-semibold">
                Username
              </label>
              <input
                id="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                className="w-full rounded-xl border border-muted-clay/35 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
                placeholder="Enter username"
                autoComplete="username"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-1 block text-sm font-semibold">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-muted-clay/35 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
                placeholder="At least 6 characters"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                required
              />
            </div>

            {mode === "signup" ? (
              <div>
                <label htmlFor="track" className="mb-1 block text-sm font-semibold">
                  Track / Section
                </label>
                <select
                  id="track"
                  value={track}
                  onChange={(event) => setTrack(event.target.value as Track)}
                  className="w-full rounded-xl border border-muted-clay/35 bg-white px-4 py-2.5 outline-none focus:border-terracotta"
                >
                  {TRACKS.map((trackOption) => (
                    <option key={trackOption} value={trackOption}>
                      {trackOption}
                    </option>
                  ))}
                </select>
              </div>
            ) : null}

            {error ? (
              <p className="rounded-lg bg-terracotta/10 px-3 py-2 text-sm font-medium text-muted-clay">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-terracotta px-4 py-3 text-sm font-bold text-warm-sand transition-colors hover:bg-muted-clay disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Please wait..." : mode === "login" ? "Login" : "Create Account"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
