import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { resend } from "@/lib/resend";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature") as string;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err) {
    console.error("Webhook signature verification failed:", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.bookingId;
    const reference = session.metadata?.reference;

    if (!bookingId || !reference) {
      return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
    }

    try {
      // Update payment status
      const booking = await prisma.booking.update({
        where: { id: bookingId },
        data: { paymentStatus: "paid" },
      });

      // Create tracking events
      const trackingEventData = [
        { label: "Booking confirmed", location: "TGL Freights Office", completed: true },
        { label: "Collection scheduled", location: booking.senderAddress, completed: false },
        { label: "Arrived at UK hub", location: "London Depot", completed: false },
        { label: "Departed UK", location: "Heathrow Airport", completed: false },
        { label: "Arrived Nigeria", location: "Lagos Airport", completed: false },
        { label: "Customs clearance", location: "Lagos Port Authority", completed: false },
        { label: "Out for delivery", location: `${booking.receiverState}, Nigeria`, completed: false },
      ];

      await prisma.trackingEvent.createMany({
        data: trackingEventData.map((e) => ({ ...e, bookingId })),
      });

      // Send confirmation email
      const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://tglfreights.co.uk";

      await resend.emails.send({
        from: "TGL Freights <onboarding@resend.dev>",
        to: booking.senderEmail,
        subject: `TGL Freights — Booking Confirmed [${reference}]`,
        html: `
          <!DOCTYPE html>
          <html>
            <head>
              <meta charset="utf-8">
              <meta name="viewport" content="width=device-width, initial-scale=1">
            </head>
            <body style="margin:0;padding:0;background:#0a0e1a;font-family:Arial,sans-serif;">
              <div style="max-width:600px;margin:0 auto;background:#111827;border-radius:12px;overflow:hidden;">
                <!-- Header -->
                <div style="background:#00c853;padding:32px 40px;text-align:center;">
                  <h1 style="margin:0;color:#ffffff;font-size:28px;font-weight:bold;">TGL Freights</h1>
                  <p style="margin:8px 0 0;color:#e8f5e9;font-size:14px;">UK to Nigeria Cargo Specialists</p>
                </div>

                <!-- Body -->
                <div style="padding:40px;">
                  <h2 style="color:#f0f4ff;margin:0 0 8px;">Booking Confirmed!</h2>
                  <p style="color:#6b7fa3;margin:0 0 32px;">Your shipment has been booked successfully.</p>

                  <!-- Reference -->
                  <div style="background:#0a0e1a;border:2px solid #00c853;border-radius:10px;padding:20px;text-align:center;margin-bottom:32px;">
                    <p style="color:#6b7fa3;margin:0 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:1px;">Booking Reference</p>
                    <p style="color:#00c853;font-size:28px;font-weight:bold;margin:0;letter-spacing:2px;">${reference}</p>
                  </div>

                  <!-- Summary Table -->
                  <table style="width:100%;border-collapse:collapse;margin-bottom:32px;">
                    <tr style="border-bottom:1px solid #1e2537;">
                      <td style="padding:10px 0;color:#6b7fa3;font-size:13px;">From</td>
                      <td style="padding:10px 0;color:#f0f4ff;font-size:13px;text-align:right;">${booking.senderName}, UK</td>
                    </tr>
                    <tr style="border-bottom:1px solid #1e2537;">
                      <td style="padding:10px 0;color:#6b7fa3;font-size:13px;">To</td>
                      <td style="padding:10px 0;color:#f0f4ff;font-size:13px;text-align:right;">${booking.receiverName}, ${booking.receiverState}, Nigeria</td>
                    </tr>
                    <tr style="border-bottom:1px solid #1e2537;">
                      <td style="padding:10px 0;color:#6b7fa3;font-size:13px;">Item</td>
                      <td style="padding:10px 0;color:#f0f4ff;font-size:13px;text-align:right;">${booking.itemType} · ${booking.weightKg}kg</td>
                    </tr>
                    <tr>
                      <td style="padding:10px 0;color:#6b7fa3;font-size:13px;">Total Paid</td>
                      <td style="padding:10px 0;color:#00c853;font-size:16px;font-weight:bold;text-align:right;">£${booking.totalAmount.toFixed(2)}</td>
                    </tr>
                  </table>

                  <!-- Track CTA -->
                  <div style="text-align:center;margin-bottom:32px;">
                    <a href="${baseUrl}/track" style="display:inline-block;background:#00c853;color:#ffffff;font-weight:bold;padding:14px 32px;border-radius:8px;text-decoration:none;font-size:15px;">
                      Track Your Shipment
                    </a>
                  </div>

                  <p style="color:#6b7fa3;font-size:13px;text-align:center;">
                    Track at: <a href="${baseUrl}/track" style="color:#00c853;">${baseUrl}/track</a><br>
                    Enter your reference: <strong style="color:#f0f4ff;">${reference}</strong>
                  </p>
                </div>

                <!-- Footer -->
                <div style="background:#0a0e1a;padding:24px 40px;text-align:center;border-top:1px solid #1e2537;">
                  <p style="color:#6b7fa3;font-size:12px;margin:0;">
                    Questions? Contact us at <a href="mailto:info@tglfreights.co.uk" style="color:#00c853;">info@tglfreights.co.uk</a>
                  </p>
                  <p style="color:#6b7fa3;font-size:11px;margin:8px 0 0;">
                    &copy; ${new Date().getFullYear()} TGL Freights Ltd. All rights reserved.
                  </p>
                </div>
              </div>
            </body>
          </html>
        `,
      });
    } catch (error) {
      console.error("Webhook processing error:", error);
      return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
}
