import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { challenges } from "@/db/schema";
import { getIsAdmin  } from "@/lib/admin";

export const GET = async (
  req: Request,
  { params }: { params: { challengeId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.challengeId);
  const data = await db.query.challenges.findFirst({
    where: eq(challenges.id, id),
  });

  return NextResponse.json(data);
};

export const PUT = async (
  req: Request,
  { params }: { params: { challengeId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.challengeId);
  const body = await req.json();

  const data = await db
    .update(challenges)
    .set({ ...body })
    .where(eq(challenges.id, id))
    .returning();

  return NextResponse.json(data);
};

export const DELETE = async (
  req: Request,
  { params }: { params: { challengeId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.challengeId);
  const data = await db
    .delete(challenges)
    .where(eq(challenges.id, id))
    .returning();

  return NextResponse.json(data);
};