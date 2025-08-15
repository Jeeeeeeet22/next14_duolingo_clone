import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { lessons } from "@/db/schema";
import { getIsAdmin } from "@/lib/admin";

export const GET = async (
  req: Request,
  { params }: { params: { lessonId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.lessonId);
  const data = await db.query.lessons.findFirst({
    where: eq(lessons.id, id),
  });

  return NextResponse.json(data);
};

export const PUT = async (
  req: Request,
  { params }: { params: { lessonId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.lessonId);
  const body = await req.json();

  const data = await db
    .update(lessons)
    .set({ ...body })
    .where(eq(lessons.id, id))
    .returning();

  return NextResponse.json(data);
};

export const DELETE = async (
  req: Request,
  { params }: { params: { lessonId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.lessonId);
  const data = await db
    .delete(lessons)
    .where(eq(lessons.id, id))
    .returning();

  return NextResponse.json(data);
};