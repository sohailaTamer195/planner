import { getSessionFromCookies } from "@/lib/auth";
import type { Track } from "@/lib/types";
import { redirect } from "next/navigation";
import PlannerDashboard from "./planner-dashboard";

export default async function DashboardPage() {
  const session = await getSessionFromCookies();

  if (!session) {
    redirect("/");
  }

  return (
    <PlannerDashboard
      initialUsername={session.username}
      initialTrack={session.track as Track}
    />
  );
}
