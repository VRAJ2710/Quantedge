import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({
    userId: "user-1",
    token: "mock-token",
    expiresIn: 3600,
  });
}
