import { NextResponse } from "next/server";
import { getMockUserData } from "@/lib/user-data";

export async function GET() {
  const data = getMockUserData();

  return NextResponse.json(data);
}
