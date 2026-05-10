"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/lib/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[min(calc(100%-28px),1180px)] -translate-x-1/2">
      <div className="glass premium-border flex items-center justify-between rounded-full px-3 py-3">
        <Link href="/" className="flex items-center gap-3 pl-1 font-extrabold">
          <span className="grid h-10 w-10 place-items-center rounded-full border border-emeraldSoft/30 bg-emeraldSoft/10 text-emeraldSoft shadow-glow">
            E
          </span>
          <span>EcoWeb Agency</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full px-4 py-2 text-sm text-white/68 transition hover:bg-white/5 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 lg:hidden"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="h-0.5 w-5 bg-white before:block before:h-0.5 before:w-5 before:-translate-y-2 before:bg-white after:block after:h-0.5 after:w-5 after:translate-y-1.5 after:bg-white" />
        </button>
      </div>
      {open ? (
        <nav className="glass mt-3 grid rounded-3xl p-3 lg:hidden">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-white/78 hover:bg-white/5">
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
