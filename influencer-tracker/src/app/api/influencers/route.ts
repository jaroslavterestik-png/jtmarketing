import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { influencers } from "../../../../drizzle/schema";
import { asc } from "drizzle-orm";

export async function GET() {
  try {
    const all = await db
      .select()
      .from(influencers)
      .orderBy(asc(influencers.createdAt));
    return NextResponse.json(all);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "DB error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const [created] = await db
      .insert(influencers)
      .values(body)
      .returning();
    return NextResponse.json(created, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "DB error" }, { status: 500 });
  }
}
