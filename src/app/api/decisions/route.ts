import { NextResponse } from "next/server";
import { getDecisions } from "@/lib/data/repository";

export async function GET() {
  return NextResponse.json({ decisions: getDecisions() });
}
