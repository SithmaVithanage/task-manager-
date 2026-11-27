
import { NextResponse } from "next/server";
import db from "@/lib/db";

// READ: Get all tasks
export async function GET() {
  const tasks = db.prepare(
    "SELECT * FROM tasks ORDER BY id DESC"
  ).all();

  return NextResponse.json(tasks);
}

// CREATE: Add a new task
export async function POST(request: Request) {
  const body = await request.json();
  const title = body.title?.trim();

  if (!title) {
    return NextResponse.json(
      { error: "Task title is required" },
      { status: 400 }
    );
  }

  const result = db.prepare(
    "INSERT INTO tasks (title) VALUES (?)"
  ).run(title);

  const newTask = db.prepare(
    "SELECT * FROM tasks WHERE id = ?"
  ).get(result.lastInsertRowid);

  return NextResponse.json(newTask, { status: 201 });
}
