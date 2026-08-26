import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, eventType, eventDate, guests, venue, message } = body ?? {};

    if (!name || !phone || !eventType) {
      return NextResponse.json({ error: "Name, phone and event type are required." }, { status: 400 });
    }

    const [row] = await db
      .insert(enquiries)
      .values({
        name: String(name).slice(0, 200),
        phone: String(phone).slice(0, 30),
        email: email ? String(email).slice(0, 200) : null,
        eventType: String(eventType).slice(0, 60),
        eventDate: eventDate ? String(eventDate).slice(0, 30) : null,
        guests: guests ? String(guests).slice(0, 30) : null,
        venue: venue ? String(venue).slice(0, 60) : null,
        message: message ? String(message).slice(0, 2000) : null,
      })
      .returning({ id: enquiries.id });

    return NextResponse.json({ ok: true, id: row?.id }, { status: 201 });
  } catch (error) {
    console.error("Failed to save enquiry", error);
    return NextResponse.json({ error: "Unable to submit enquiry right now." }, { status: 500 });
  }
}
