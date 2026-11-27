


import { NextResponse } from "next/server";
import db from "@/lib/db";

// GET: Display one task using its ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const task = db.prepare(
    "SELECT * FROM tasks WHERE id = ?"
  ).get(id);

  if (!task) {
    return NextResponse.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(task);
}

// PATCH: Update an existing task
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  const existingTask = db.prepare(
    "SELECT * FROM tasks WHERE id = ?"
  ).get(id) as
    | { id: number; title: string; completed: number }
    | undefined;

  if (!existingTask) {
    return NextResponse.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  const title = body.title ?? existingTask.title;
  const completed = body.completed ?? existingTask.completed;

  db.prepare(
    "UPDATE tasks SET title = ?, completed = ? WHERE id = ?"
  ).run(title, completed ? 1 : 0, id);

  const updatedTask = db.prepare(
    "SELECT * FROM tasks WHERE id = ?"
  ).get(id);

  return NextResponse.json(updatedTask);
}

// DELETE: Delete a task
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const result = db.prepare(
    "DELETE FROM tasks WHERE id = ?"
  ).run(id);

  if (result.changes === 0) {
    return NextResponse.json(
      { message: "Task not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    message: "Task deleted successfully"
  });
}

