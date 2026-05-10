"use client";

import { FormEvent, useState } from "react";

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [note, setNote] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Strategy call enquiry from ${form.get("name") || "EcoWeb website"}`;
    const body = [
      `Name: ${form.get("name") || ""}`,
      `Email: ${form.get("email") || ""}`,
      `Website: ${form.get("website") || ""}`,
      `Business type: ${form.get("businessType") || ""}`,
      `Monthly revenue range: ${form.get("revenue") || ""}`,
      `Main goal: ${form.get("goal") || ""}`,
      "",
      `${form.get("message") || ""}`
    ].join("\n");
    window.location.href = `mailto:info@ecowebagency.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setNote("Your email app should open with the enquiry ready to send.");
  }

  return (
    <form onSubmit={submit} className="glass premium-border grid gap-4 rounded-[2rem] p-5 md:grid-cols-2 md:p-8">
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Name
        <input required name="name" className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Email
        <input required name="email" type="email" className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Website
        <input name="website" type="url" placeholder="https://" className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
      </label>
      <label className="grid gap-2 text-sm font-bold text-white/80">
        Business type
        <input name="businessType" placeholder="Shopify, service, sustainable brand..." className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
      </label>
      {!compact ? (
        <>
          <label className="grid gap-2 text-sm font-bold text-white/80">
            Monthly revenue range
            <select name="revenue" className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60">
              <option value="">Select range</option>
              <option>Under $25k</option>
              <option>$25k - $75k</option>
              <option>$75k - $250k</option>
              <option>$250k+</option>
            </select>
          </label>
          <label className="grid gap-2 text-sm font-bold text-white/80">
            Main goal
            <input name="goal" placeholder="AI visibility, SEO, Shopify growth..." className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
          </label>
        </>
      ) : null}
      <label className="grid gap-2 text-sm font-bold text-white/80 md:col-span-2">
        Business Goals
        <textarea name="message" rows={5} className="rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-white outline-none focus:border-emeraldSoft/60" />
      </label>
      <button className="rounded-full bg-gradient-to-r from-emeraldSoft to-emeraldHot px-7 py-4 font-extrabold text-black shadow-glow md:col-span-2" type="submit">
        Book a Strategy Call
      </button>
      {note ? <p className="text-sm text-white/55 md:col-span-2">{note}</p> : null}
    </form>
  );
}
