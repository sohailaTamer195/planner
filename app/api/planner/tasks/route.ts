import { getSessionFromRequest } from "@/lib/auth";
import { getDb } from "@/lib/mongodb";
import { DAYS, type Day } from "@/lib/types";
import { ObjectId } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

type TaskDocument = {
  _id?: ObjectId;
  userId: ObjectId;
  day: Day;
  subject: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
};

function isDay(value: string): value is Day {
  return DAYS.includes(value as Day);
}

function toClientTask(task: TaskDocument) {
  if (!task._id) {
    throw new Error("Task is missing id.");
  }

  return {
    id: task._id.toString(),
    day: task.day,
    subject: task.subject,
    title: task.title,
    completed: task.completed,
  };
}

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = new ObjectId(session.userId);
  const dayFilter = request.nextUrl.searchParams.get("day");

  const query: Partial<Pick<TaskDocument, "userId" | "day">> = { userId };
  if (dayFilter && isDay(dayFilter)) {
    query.day = dayFilter;
  }

  const db = await getDb();
  const tasks = await db
    .collection<TaskDocument>("tasks")
    .find(query)
    .sort({ createdAt: -1 })
    .toArray();

  return NextResponse.json({ tasks: tasks.map(toClientTask) });
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { day, subject, title } = (await request.json()) as {
    day?: string;
    subject?: string;
    title?: string;
  };

  if (!day || !isDay(day)) {
    return NextResponse.json({ error: "Invalid day selected." }, { status: 400 });
  }

  if (!subject || subject.trim().length < 2) {
    return NextResponse.json({ error: "Subject is required." }, { status: 400 });
  }

  if (!title || title.trim().length < 3) {
    return NextResponse.json(
      { error: "Task title must be at least 3 characters." },
      { status: 400 },
    );
  }

  const db = await getDb();
  const tasks = db.collection<TaskDocument>("tasks");
  const now = new Date();

  const insertResult = await tasks.insertOne({
    userId: new ObjectId(session.userId),
    day,
    subject: subject.trim(),
    title: title.trim(),
    completed: false,
    createdAt: now,
    updatedAt: now,
  });

  const createdTask = await tasks.findOne({ _id: insertResult.insertedId });

  return NextResponse.json({ task: createdTask ? toClientTask(createdTask) : null });
}

export async function PATCH(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, day, subject, title, completed } = (await request.json()) as {
    id?: string;
    day?: string;
    subject?: string;
    title?: string;
    completed?: boolean;
  };

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid task id." }, { status: 400 });
  }

  const updates: Partial<Pick<TaskDocument, "day" | "subject" | "title" | "completed" | "updatedAt">> = {
    updatedAt: new Date(),
  };

  if (typeof completed === "boolean") {
    updates.completed = completed;
  }

  if (day) {
    if (!isDay(day)) {
      return NextResponse.json({ error: "Invalid day selected." }, { status: 400 });
    }
    updates.day = day;
  }

  if (typeof subject === "string") {
    const cleanSubject = subject.trim();
    if (cleanSubject.length < 2) {
      return NextResponse.json({ error: "Subject is required." }, { status: 400 });
    }
    updates.subject = cleanSubject;
  }

  if (typeof title === "string") {
    const cleanTitle = title.trim();
    if (cleanTitle.length < 3) {
      return NextResponse.json(
        { error: "Task title must be at least 3 characters." },
        { status: 400 },
      );
    }
    updates.title = cleanTitle;
  }

  const db = await getDb();
  const tasks = db.collection<TaskDocument>("tasks");

  await tasks.updateOne(
    { _id: new ObjectId(id), userId: new ObjectId(session.userId) },
    { $set: updates },
  );

  const updatedTask = await tasks.findOne({
    _id: new ObjectId(id),
    userId: new ObjectId(session.userId),
  });

  return NextResponse.json({ task: updatedTask ? toClientTask(updatedTask) : null });
}

export async function DELETE(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = (await request.json()) as { id?: string };

  if (!id || !ObjectId.isValid(id)) {
    return NextResponse.json({ error: "Invalid task id." }, { status: 400 });
  }

  const db = await getDb();

  await db.collection<TaskDocument>("tasks").deleteOne({
    _id: new ObjectId(id),
    userId: new ObjectId(session.userId),
  });

  return NextResponse.json({ success: true });
}
