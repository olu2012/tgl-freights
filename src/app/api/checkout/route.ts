import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";
import { PRICING } from "@/lib/constants";

function generateReference(): string {
  const year = new Date().getFullYear();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TGL-${year}-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      senderName,
      senderPhone,
      senderEmail,
      senderAddress,
      collectionType,
      collectionDate,
      collectionAddress,
      receiverName,
      receiverPhone,
      receiverAddress,
      receiverState,
      itemType,
      weightKg,
      description,
      declaredValue,
    } = body;

    const weight = parseFloat(weightKg);
    const shippingCost = weight * PRICING.shippingPerKg;
    const insuranceCost = weight * PRICING.insurancePerKg;
    const collectionFee = collectionType === "collection" ? PRICING.collectionFee : 0;
    const totalAmount = shippingCost + insuranceCost + collectionFee;

    const reference = generateReference();
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

    // Save booking to DB
    const booking = await prisma.booking.create({
      data: {
        reference,
        senderName,
        senderPhone,
        senderEmail,
        senderAddress,
        collectionType,
        collectionDate: collectionDate || null,
        collectionAddress: collectionAddress || null,
        receiverName,
        receiverPhone,
        receiverAddress,
        receiverState,
        itemType,
        weightKg: weight,
        description,
        declaredValue: parseFloat(declaredValue),
        shippingCost,
        insuranceCost,
        collectionFee,
        totalAmount,
        paymentStatus: "pending",
        status: "Booked",
      },
    });

    // Create Stripe Checkout Session
    const lineItems = [
      {
        price_data: {
          currency: "gbp",
          product_data: {
            name: `TGL Freights — Shipping (${weight}kg)`,
            description: `UK to Nigeria cargo shipping · ${itemType} · ${description}`,
          },
          unit_amount: Math.round(shippingCost * 100),
        },
        quantity: 1,
      },
      {
        price_data: {
          currency: "gbp",
          product_data: {
            name: "Cargo Insurance",
            description: `Insurance for ${weight}kg shipment`,
          },
          unit_amount: Math.round(insuranceCost * 100),
        },
        quantity: 1,
      },
    ];

    if (collectionFee > 0) {
      lineItems.push({
        price_data: {
          currency: "gbp",
          product_data: {
            name: "Door Collection Service",
            description: "Collection from your UK address",
          },
          unit_amount: Math.round(collectionFee * 100),
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: lineItems,
      mode: "payment",
      success_url: `${baseUrl}/confirmation?ref=${reference}`,
      cancel_url: `${baseUrl}/book`,
      customer_email: senderEmail,
      metadata: {
        bookingId: booking.id,
        reference,
      },
    });

    // Store session ID
    await prisma.booking.update({
      where: { id: booking.id },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
