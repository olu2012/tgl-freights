import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const ref = req.nextUrl.searchParams.get("ref");

  if (!ref) {
    return NextResponse.json({ error: "Reference is required" }, { status: 400 });
  }

  try {
    const booking = await prisma.booking.findUnique({
      where: { reference: ref.toUpperCase() },
      include: {
        trackingEvents: {
          orderBy: { createdAt: "asc" },
        },
      },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    return NextResponse.json({ booking });
  } catch (error) {
    console.error("Track error:", error);
    return NextResponse.json({ error: "Failed to fetch tracking info" }, { status: 500 });
  }
}
