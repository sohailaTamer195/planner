"use client";

import { DashboardSkeleton } from "@/components/ui/DashboardSkeleton";
import { SUBJECTS_BY_TRACK } from "@/lib/subjects";
import {
  DAYS,
  TRACKS,
  type Day,
  type PlannerTask,
  type Track,
} from "@/lib/types";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type DashboardProps = {
  initialUsername: string;
  initialTrack: Track;
};

export default function PlannerDashboard({
  initialUsername,
  initialTrack,
}: DashboardProps) {
  const router = useRouter();
  const [track, setTrack] = useState<Track>(initialTrack);
  const [tasks, setTasks] = useState<PlannerTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [showComposer, setShowComposer] = useState(true);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  const [dropDay, setDropDay] = useState<Day | null>(null);
  const [recentlyMovedTaskId, setRecentlyMovedTaskId] = useState<string | null>(
    null,
  );
  const [newTaskDay, setNewTaskDay] = useState<Day>("Saturday");
  const [newTaskSubject, setNewTaskSubject] = useState<string>(
    SUBJECTS_BY_TRACK[initialTrack][0],
  );
  const [newTaskTitle, setNewTaskTitle] = useState("");

  const subjects = SUBJECTS_BY_TRACK[track];

  useEffect(() => {
    void loadTasks();
  }, []);

  useEffect(() => {
    if (!subjects.includes(newTaskSubject)) {
      setNewTaskSubject(subjects[0]);
    }
  }, [subjects, newTaskSubject]);

  async function loadTasks() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/planner/tasks", { cache: "no-store" });
      const data = (await response.json()) as {
        tasks?: PlannerTask[];
        error?: string;
      };

      if (!response.ok) {
        setError(data.error ?? "Failed to load tasks.");
        return;
      }

      setTasks(data.tasks ?? []);
    } catch {
      setError("Could not load planner tasks.");
    } finally {
      setLoading(false);
    }
  }

  async function updateTrack(nextTrack: Track) {
    setTrack(nextTrack);
    setSaving(true);

    try {
      const response = await fetch("/api/auth/track", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ track: nextTrack }),
      });

      if (!response.ok) {
        setError("Could not update track.");
      }
    } catch {
      setError("Could not update track.");
    } finally {
      setSaving(false);
    }
  }

  async function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newTaskTitle.trim()) {
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/planner/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          day: newTaskDay,
          subject: newTaskSubject,
          title: newTaskTitle,
        }),
      });

      const data = (await response.json()) as {
        task?: PlannerTask;
        error?: string;
      };

      if (!response.ok || !data.task) {
        setError(data.error ?? "Could not add task.");
        return;
      }

      setTasks((current) => [data.task as PlannerTask, ...current]);
      setNewTaskTitle("");
    } catch {
      setError("Could not add task.");
    } finally {
      setSaving(false);
    }
  }

  async function updateTask(id: string, updates: Partial<PlannerTask>) {
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/planner/tasks", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...updates }),
      });

      const data = (await response.json()) as {
        task?: PlannerTask;
        error?: string;
      };

      if (!response.ok || !data.task) {
        setError(data.error ?? "Could not update task.");
        return;
      }

      setTasks((current) =>
        current.map((task) =>
          task.id === id ? (data.task as PlannerTask) : task,
        ),
      );
    } catch {
      setError("Could not update task.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(id: string) {
    setSaving(true);
    setError("");

    try {
      const response = await fetch("/api/planner/tasks", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (!response.ok) {
        setError("Could not delete task.");
        return;
      }

      setTasks((current) => current.filter((task) => task.id !== id));
    } catch {
      setError("Could not delete task.");
    } finally {
      setSaving(false);
    }
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  function onTaskDragStart(
    event: React.DragEvent<HTMLDivElement>,
    taskId: string,
  ) {
    event.dataTransfer.setData("text/plain", taskId);
    event.dataTransfer.effectAllowed = "move";
    setDraggedTaskId(taskId);
  }

  function onTaskDragEnd() {
    setDraggedTaskId(null);
    setDropDay(null);
  }

  function onDayDragOver(event: React.DragEvent<HTMLElement>, day: Day) {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dropDay !== day) {
      setDropDay(day);
    }
  }

  async function onDropToDay(
    event: React.DragEvent<HTMLElement>,
    targetDay: Day,
  ) {
    event.preventDefault();

    const taskId = event.dataTransfer.getData("text/plain") || draggedTaskId;
    setDropDay(null);

    if (!taskId) {
      return;
    }

    const task = tasks.find((item) => item.id === taskId);
    if (!task || task.day === targetDay) {
      return;
    }

    await updateTask(taskId, { day: targetDay });
    setRecentlyMovedTaskId(taskId);
    window.setTimeout(() => setRecentlyMovedTaskId(null), 700);
  }

  const dailyProgress = useMemo(() => {
    return DAYS.map((day) => {
      const dayTasks = tasks.filter((task) => task.day === day);
      const completed = dayTasks.filter((task) => task.completed).length;
      return { day, completed, total: dayTasks.length, tasks: dayTasks };
    });
  }, [tasks]);

  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );

  const completionRate =
    tasks.length === 0 ? 0 : Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="relative min-h-screen overflow-hidden bg-warm-sand text-charcoal">
      <div className="pointer-events-none absolute inset-0 opacity-80">
        <div className="absolute -top-24 left-[-150px] h-80 w-80 rounded-full bg-terracotta/20 blur-3xl animate-float-soft" />
        <div className="absolute right-[-120px] top-20 h-72 w-72 rounded-full bg-muted-clay/20 blur-3xl animate-float-soft [animation-delay:0.6s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(193,96,58,0.1),transparent_26%),radial-gradient(circle_at_80%_24%,rgba(160,82,45,0.1),transparent_30%)]" />
      </div>

      <main className="relative mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
        {/* Header */}
        <header className="mb-6 flex flex-col gap-4 rounded-[40px] border border-muted-clay/35 bg-[#fff7ec]/95 p-5 shadow-[0_16px_44px_rgba(30,28,26,0.09)] animate-rise-in md:flex-row md:items-center md:justify-between md:p-6">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-muted-clay">
              THANAWYA AMMA PLANNER
            </p>
            <h1 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
              Welcome, {initialUsername}
            </h1>
            <p className="mt-1 text-sm text-charcoal/80">
              Plan your week, complete tasks, and move unfinished work to
              another day.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={track}
              onChange={(event) => updateTrack(event.target.value as Track)}
              className="cursor-pointer rounded-3xl border border-muted-clay/35 bg-warm-sand px-3 py-2 text-sm font-semibold outline-none transition-colors focus:border-terracotta"
            >
              {TRACKS.map((trackOption) => (
                <option key={trackOption} value={trackOption}>
                  {trackOption}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={logout}
              className="rounded-3xl bg-charcoal px-4 py-2 text-sm font-semibold text-warm-sand transition-all duration-200 hover:-translate-y-0.5"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Stats + composer */}
        <section className="mb-6 rounded-[40px] border border-muted-clay/35 bg-[#fff7ec]/95 p-5 shadow-[0_14px_34px_rgba(30,28,26,0.08)] animate-rise-in [animation-delay:0.08s] md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold md:text-2xl">
              Your Weekly Focus Board
            </h2>
            <button
              type="button"
              onClick={() => setShowComposer((current) => !current)}
              className="rounded-full border border-muted-clay/40 bg-warm-sand px-4 py-1.5 text-xs font-bold tracking-wide text-charcoal transition-colors hover:bg-charcoal hover:text-warm-sand"
            >
              {showComposer ? "Hide Task Composer" : "Show Task Composer"}
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/70">
                Total Tasks
              </p>
              <p className="mt-1 text-2xl font-black">{tasks.length}</p>
            </div>
            <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/70">
                Completed
              </p>
              <p className="mt-1 text-2xl font-black">{completedTasks}</p>
            </div>
            <div className="rounded-3xl border border-muted-clay/30 bg-warm-sand px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/70">
                Progress
              </p>
              <p className="mt-1 text-2xl font-black">{completionRate}%</p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-muted-clay/20">
                <div
                  className="h-full rounded-full bg-terracotta transition-[width] duration-500"
                  style={{ width: `${completionRate}%` }}
                />
              </div>
            </div>
          </div>

          {/* Composer — slides open/closed */}
          <div
            className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${
              showComposer ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <form
              onSubmit={addTask}
              className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-4"
            >
              <select
                value={newTaskDay}
                onChange={(event) => setNewTaskDay(event.target.value as Day)}
                className="cursor-pointer rounded-3xl border border-muted-clay/30 bg-warm-sand px-3 py-2.5 outline-none transition-colors focus:border-terracotta"
              >
                {DAYS.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>

              <select
                value={newTaskSubject}
                onChange={(event) => setNewTaskSubject(event.target.value)}
                className="cursor-pointer rounded-3xl border border-muted-clay/30 bg-warm-sand px-3 py-2.5 outline-none transition-colors focus:border-terracotta"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </select>

              <input
                value={newTaskTitle}
                onChange={(event) => setNewTaskTitle(event.target.value)}
                placeholder="Task or topic for study"
                className="rounded-3xl border border-muted-clay/30 bg-white px-3 py-2.5 outline-none transition-colors focus:border-terracotta md:col-span-2"
              />

              <button
                type="submit"
                disabled={saving}
                className="rounded-3xl bg-terracotta px-4 py-2.5 font-semibold text-warm-sand transition-all duration-200 hover:-translate-y-0.5 hover:bg-muted-clay disabled:cursor-not-allowed disabled:opacity-70 md:col-span-4"
              >
                Add Task
              </button>
            </form>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {subjects.map((subject) => (
              <button
                key={subject}
                type="button"
                onClick={() => setNewTaskSubject(subject)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                  subject === newTaskSubject
                    ? "border-terracotta bg-terracotta text-warm-sand"
                    : "border-muted-clay/40 bg-warm-sand text-charcoal hover:border-terracotta"
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </section>

        {error ? (
          <p className="mb-4 rounded-3xl bg-terracotta/10 px-4 py-3 text-sm font-medium text-muted-clay animate-rise-in">
            {error}
          </p>
        ) : null}

        {saving ? (
          <p className="mb-4 animate-pulse text-xs font-semibold uppercase tracking-wide text-muted-clay">
            Syncing changes...
          </p>
        ) : null}

        {loading ? (
          <DashboardSkeleton />
        ) : (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {dailyProgress.map(({ day, completed, total, tasks: dayTasks }) => (
              <article
                key={day}
                onDragOver={(event) => onDayDragOver(event, day)}
                onDrop={(event) => void onDropToDay(event, day)}
                className={`rounded-[32px] border bg-[#fff7ec]/95 p-4 shadow-[0_10px_24px_rgba(30,28,26,0.08)] transition-all duration-200 animate-rise-in ${
                  dropDay === day
                    ? "border-terracotta ring-2 ring-terracotta/30"
                    : "border-muted-clay/35"
                }`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-lg font-extrabold">{day}</h3>
                  <span className="rounded-full bg-charcoal px-2.5 py-1 text-xs font-semibold text-warm-sand">
                    {completed}/{total} done
                  </span>
                </div>

                <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-muted-clay/20">
                  <div
                    className="h-full rounded-full bg-terracotta transition-[width] duration-500"
                    style={{
                      width: `${total === 0 ? 0 : Math.round((completed / total) * 100)}%`,
                    }}
                  />
                </div>

                <div className="space-y-2">
                  {dayTasks.length === 0 ? (
                    <p className="rounded-2xl border border-dashed border-muted-clay/45 bg-warm-sand px-3 py-3 text-sm text-charcoal/70 transition-colors">
                      Drop a task here or add one from the composer.
                    </p>
                  ) : (
                    dayTasks.map((task) => (
                      <div
                        key={task.id}
                        draggable
                        onDragStart={(event) => onTaskDragStart(event, task.id)}
                        onDragEnd={onTaskDragEnd}
                        className={`rounded-3xl border bg-warm-sand p-3 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_20px_rgba(30,28,26,0.12)] active:cursor-grabbing ${
                          draggedTaskId === task.id
                            ? "cursor-grabbing border-terracotta opacity-75"
                            : "cursor-grab border-muted-clay/30"
                        } ${recentlyMovedTaskId === task.id ? "ring-2 ring-terracotta/30" : ""}`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <label className="flex items-start gap-2">
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={(event) =>
                                void updateTask(task.id, {
                                  completed: event.target.checked,
                                })
                              }
                              className="mt-1 h-4 w-4 accent-terracotta"
                            />
                            <span
                              className={
                                task.completed ? "line-through opacity-70" : ""
                              }
                            >
                              <span className="block text-sm font-bold">
                                {task.subject}
                              </span>
                              <span className="block text-sm">
                                {task.title}
                              </span>
                            </span>
                          </label>

                          <button
                            type="button"
                            onClick={() => void deleteTask(task.id)}
                            className="rounded-full bg-terracotta/10 px-2.5 py-1 text-xs font-bold text-muted-clay transition-colors hover:bg-terracotta/20"
                          >
                            Delete
                          </button>
                        </div>

                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <span className="font-semibold text-charcoal/70">
                            Move to:
                          </span>
                          <select
                            value={task.day}
                            onChange={(event) =>
                              void updateTask(task.id, {
                                day: event.target.value as Day,
                              })
                            }
                            className="cursor-pointer rounded-2xl border border-muted-clay/35 bg-white px-2 py-1 outline-none transition-colors focus:border-terracotta"
                          >
                            {DAYS.map((nextDay) => (
                              <option key={nextDay} value={nextDay}>
                                {nextDay}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
