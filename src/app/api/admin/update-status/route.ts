import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { TRACKING_STATUSES } from "@/lib/constants";

export async function POST(req: NextRequest) {
  try {
    const { bookingId, newStatus } = await req.json();

    if (!bookingId || !newStatus) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    if (!TRACKING_STATUSES.includes(newStatus)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    // Map status to tracking event label
    const statusToEventLabel: Record<string, string> = {
      Collected: "Collection scheduled",
      "In Transit": "Departed UK",
      Customs: "Customs clearance",
      "Out for Delivery": "Out for delivery",
      Delivered: "Out for delivery",
    };

    const targetLabel = statusToEventLabel[newStatus];

    // Update booking status
    const booking = await prisma.booking.update({
      where: { id: bookingId },
      data: { status: newStatus },
    });

    // Mark the corresponding tracking event as completed
    if (targetLabel) {
      await prisma.trackingEvent.updateMany({
        where: { bookingId, label: { contains: targetLabel.split(" ")[0] } },
        data: { completed: true },
      });
    }

    // Also mark "Arrived at UK hub" and "Arrived Nigeria" based on status progression
    const completionMap: Record<string, string[]> = {
      Collected: ["Booking confirmed", "Collection scheduled"],
      "In Transit": ["Booking confirmed", "Collection scheduled", "Arrived at UK hub", "Departed UK"],
      Customs: ["Booking confirmed", "Collection scheduled", "Arrived at UK hub", "Departed UK", "Arrived Nigeria"],
      "Out for Delivery": ["Booking confirmed", "Collection scheduled", "Arrived at UK hub", "Departed UK", "Arrived Nigeria", "Customs clearance"],
      Delivered: ["Booking confirmed", "Collection scheduled", "Arrived at UK hub", "Departed UK", "Arrived Nigeria", "Customs clearance", "Out for delivery"],
    };

    const labelsToComplete = completionMap[newStatus];
    if (labelsToComplete) {
      for (const label of labelsToComplete) {
        await prisma.trackingEvent.updateMany({
          where: { bookingId, label },
          data: { completed: true },
        });
      }
    }

    return NextResponse.json({ success: true, booking });
  } catch (error) {
    console.error("Update status error:", error);
    return NextResponse.json({ error: "Failed to update status" }, { status: 500 });
  }
}
