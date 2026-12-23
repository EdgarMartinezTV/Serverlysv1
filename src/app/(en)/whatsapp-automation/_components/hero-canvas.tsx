"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Avatar, Bot, Bubble, Phone, Tick } from "./mocks";

/**
 * WhatsApp automation hero (2026-12-22).
 *
 * COMPLETE on first paint, same rule as /custom-development: the phone shows
 * a whole conversation from the start, with the ConvoAI inbox behind it and
 * the "lead saved" / "booked" cards over it. The animation only cycles which
 * inbox row is highlighted and pulses the floating cards; nothing starts empty.
 *
 * Reduced motion: static, fully composed frame.
 */

const INBOX = [
  { n: "Maria Lopez", m: "10am please!", c: "#be185d", t: "11:48 PM" },
  { n: "Daniel Ortiz", m: "Can someone come this week?", c: "#0369a1", t: "11:31 PM" },
  { n: "Sam K.", m: "Thanks, ordered!", c: "#7c3aed", t: "10:05 PM" },
  { n: "Priya R.", m: "Perfect, see you then", c: "#ca8a04", t: "9:40 PM" },
  { n: "Jordan T.", m: "Do you deliver to Doral?", c: "#15803d", t: "9:12 PM" },
];

function useTick(ms: number, count: number) {
  const [i, setI] = useState(0);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const t = setTimeout(sync, 0);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      mq.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % count), ms);
    return () => clearInterval(t);
  }, [ms, count, reduced]);
  return reduced ? 0 : i;
}

export function HeroCanvas() {
  const tick = useTick(1800, INBOX.length);

  return (
    <div aria-hidden="true" className="relative isolate pt-4 pb-6 sm:pt-6 sm:pb-10 xl:pl-6">
      {/* Light */}
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_60%_at_55%_50%,rgb(36_72_255/0.55),transparent_72%)]" />
      <div className="absolute top-[10%] right-[2%] -z-20 hidden h-[44%] w-[48%] bg-primary/25 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] sm:block" />

      <div className="relative flex items-center justify-center sm:justify-start">
        {/* Back layer: the ConvoAI inbox */}
        <div className="absolute top-6 right-0 -z-10 hidden w-[68%] overflow-hidden rounded-2xl bg-white shadow-[0_30px_80px_rgb(0_0_40/0.6)] ring-1 ring-black/10 sm:block">
          <div className="flex items-center justify-between border-b border-black/[0.06] bg-[#f8fafc] px-3 py-2">
            <span className="text-[11px] font-semibold text-[#111827]">Inbox · WhatsApp</span>
            <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[9.5px] font-semibold text-[#15803d]">
              <Bot className="size-3" /> AI Employee · 24/7
            </span>
          </div>
          <ul className="pl-[34%]">
            {INBOX.map((c, i) => (
              <li
                key={c.n}
                className={cn(
                  "flex items-center gap-2 border-b border-black/[0.04] px-3 py-2.5 transition-colors duration-500",
                  i === tick && "bg-[#eef2ff]",
                )}
              >
                <Avatar letter={c.n[0]} color={c.c} size="size-7" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-semibold text-[#111827]">{c.n}</p>
                  <p className="truncate text-[10px] text-[#6b7280]">{c.m}</p>
                </div>
                <span className="shrink-0 text-[9px] text-[#9ca3af]">{c.t}</span>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 gap-2 border-t border-black/[0.06] py-2.5 pr-3 pl-[36%] text-center">
            {[
              ["24", "chats tonight"],
              ["9", "leads saved"],
              ["5", "booked"],
            ].map(([n, l]) => (
              <div key={l}>
                <p className="text-[14px] leading-tight font-semibold text-[#111827]">{n}</p>
                <p className="text-[9px] text-[#6b7280]">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Front layer: the customer's chat */}
        <Phone name="Lumière Nail Studio" avatar={{ letter: "L", color: "#be185d" }} className="w-[270px] sm:ml-4">
          <span className="mx-auto rounded-md bg-white/90 px-2 py-0.5 text-[8.5px] font-medium text-[#54656f]">Today</span>
          <Bubble from="in" text="Hi! how much is a gel manicure? anything open Saturday?" time="11:47 PM" />
          <Bubble from="out" text="Hi Maria! Gel manicure is $45, about an hour 💅 Saturday I have 10:00 AM or 1:30 PM." time="11:47 PM" />
          <Bubble from="in" text="10am please!" time="11:48 PM" />
          <Bubble from="out" text="Booked ✅ Saturday 10:00 AM. I'll send you a reminder the day before. See you then!" time="11:48 PM" />
        </Phone>
      </div>

      {/* Floating: lead saved */}
      <div
        className={cn(
          "absolute top-0 right-2 hidden w-[220px] rounded-2xl bg-white p-3 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 transition-transform duration-500 sm:block",
          tick % 2 === 0 ? "translate-y-0" : "-translate-y-1",
        )}
      >
        <div className="flex items-center gap-2">
          <Avatar letter="M" color="#be185d" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#111827]">Maria Lopez</p>
            <p className="text-[9.5px] text-[#6b7280]">Contact saved · lead score 92</p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {["#gel-manicure", "#new-client"].map((t) => (
            <span key={t} className="rounded-md bg-[#eef2ff] px-1.5 py-0.5 text-[9px] font-medium text-[#3730a3]">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Floating: booked */}
      <div className="absolute right-6 bottom-0 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 sm:flex">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#22c55e] text-white">
          <Tick className="size-4" />
        </span>
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Booked · Sat 10:00 AM</span>
          <span className="block text-[9.5px] text-[#6b7280]">Reminder scheduled · nobody was awake</span>
        </span>
      </div>
    </div>
  );
}
