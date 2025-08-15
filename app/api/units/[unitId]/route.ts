import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import db from "@/db/drizzle";
import { getIsAdmin } from "@/lib/admin";
import { units } from "@/db/schema";


export const GET = async (
  req: Request,
  { params }: { params: { unitId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.unitId);
  const data = await db.query.units.findFirst({
    where: eq(units.id, id),
  });

  return NextResponse.json(data);
};

export const PUT = async (
  req: Request,
  { params }: { params: { unitId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.unitId);
  const body = await req.json();

  const data = await db
    .update(units)
    .set({ ...body })
    .where(eq(units.id, id))
    .returning();

  return NextResponse.json(data);
};

export const DELETE = async (
  req: Request,
  { params }: { params: { unitId: string } }
) => {
  if (!getIsAdmin()) return new NextResponse("Unauthorized", { status: 403 });

  const id = Number(params.unitId);
  const data = await db
    .delete(units)
    .where(eq(units.id, id))
    .returning();

  return NextResponse.json(data);
};