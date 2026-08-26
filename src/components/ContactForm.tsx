"use client";

import { useState, type FormEvent } from "react";

const inputClass =
  "w-full border-b border-[#d9c6bf] bg-transparent py-3 text-[15px] text-[#2b0710] placeholder:text-[#a58e91] focus:border-[#4a0e1e] focus:outline-none";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Something went wrong. Please call us directly.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[#cba660]/50 bg-[#fbf3e6] p-10 text-center">
        <p className="font-display text-2xl text-[#4a0e1e]">Thank you for reaching out.</p>
        <p className="mt-3 text-sm text-[#5c4a4d]">
          Our team will contact you shortly to discuss your celebration. For urgent enquiries, please call us directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Name *</label>
        <input required name="name" type="text" className={inputClass} placeholder="Your full name" />
      </div>
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Phone Number *</label>
        <input required name="phone" type="tel" className={inputClass} placeholder="10-digit mobile number" />
      </div>
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Email</label>
        <input name="email" type="email" className={inputClass} placeholder="you@email.com" />
      </div>
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Event Type *</label>
        <select required name="eventType" className={inputClass}>
          <option value="">Select event type</option>
          <option>Wedding</option>
          <option>Engagement</option>
          <option>Birthday</option>
          <option>Retirement</option>
          <option>Commercial Event</option>
          <option>Family Function</option>
          <option>Other</option>
        </select>
      </div>
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Event Date</label>
        <input name="eventDate" type="date" className={inputClass} />
      </div>
      <div className="sm:col-span-1">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Expected Guests</label>
        <input name="guests" type="text" className={inputClass} placeholder="e.g. 500" />
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Preferred Venue</label>
        <select name="venue" className={inputClass}>
          <option value="">Select a venue</option>
          <option>Sai Garden</option>
          <option>Sai Kripa</option>
          <option>Not Sure</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label className="mb-1 block text-[0.65rem] uppercase tracking-[0.16em] text-[#9c5e67]">Message</label>
        <textarea name="message" rows={4} className={inputClass} placeholder="Tell us a little about your celebration" />
      </div>

      {status === "error" && <p className="sm:col-span-2 text-sm text-red-700">{errorMsg}</p>}

      <div className="sm:col-span-2">
        <button type="submit" disabled={status === "loading"} className="btn-primary w-full sm:w-auto">
          {status === "loading" ? "Sending..." : "Send Enquiry"}
        </button>
      </div>
    </form>
  );
}
