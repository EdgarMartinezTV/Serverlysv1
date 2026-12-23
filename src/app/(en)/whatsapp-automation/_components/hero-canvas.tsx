"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Bot, BrandLogo, Bubble, Buttons, DayPill, Face, InboxApp, INBOX_ROWS, Phone, Tick } from "./mocks";

/**
 * WhatsApp automation hero (2026-12-22, second pass: "the realest possible").
 *
 * COMPLETE on first paint: the ConvoAI inbox (browser window) behind, the
 * customer's phone in front with a finished conversation, and two floating
 * cards. The animation only moves the highlighted inbox row and nudges the
 * lead card; nothing starts empty.
 *
 * Reduced motion: static, fully composed frame.
 */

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
  const tick = useTick(2200, 4);
  const row = [0, 1, 3, 4][tick];

  return (
    <div aria-hidden="true" className="relative isolate pt-2 pb-8 sm:pt-4 sm:pb-12">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(55%_60%_at_55%_50%,rgb(36_72_255/0.55),transparent_72%)]" />

      {/* Back: the ConvoAI inbox */}
      <div className="absolute top-0 right-0 -z-10 hidden w-[86%] sm:block">
        <InboxApp active={row} showContact={false} className="[&>div:last-child]:h-[330px]" />
      </div>

      {/* Front: the customer's phone */}
      <div className="flex justify-center sm:justify-start sm:pt-10">
        <Phone logo={<BrandLogo kind="lumiere" className="size-[30px] text-[15px]" />} name="Lumière Nail Studio" time="11:48" className="w-[272px]">
          <DayPill>Today</DayPill>
          <Bubble from="in" text="Hi! how much is a gel manicure? anything open Saturday?" time="11:47 PM" />
          <Bubble
            from="out"
            text="Hi Maria! Gel manicure is $45, about an hour 💅 Saturday I have 10:00 AM or 1:30 PM."
            time="11:47 PM"
            extra={<Buttons items={[{ label: "10:00 AM" }, { label: "1:30 PM" }]} />}
          />
          <Bubble from="in" text="10:00 AM" time="11:48 PM" />
          <Bubble from="out" text="Booked ✅ Saturday 10:00 AM. I'll send you a reminder the day before. See you then!" time="11:48 PM" />
        </Phone>
      </div>

      {/* Floating: lead saved */}
      <div
        className={cn(
          "absolute right-2 bottom-24 hidden w-[230px] rounded-2xl bg-white p-3 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 transition-transform duration-700 sm:block",
          tick % 2 === 0 ? "translate-y-0" : "-translate-y-1.5",
        )}
      >
        <div className="flex items-center gap-2">
          <Face who="maria" className="size-8" />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[#111827]">{INBOX_ROWS[0].name}</p>
            <p className="flex items-center gap-1 text-[9.5px] text-[#6b7280]">
              <Bot className="size-3 text-[#2f6bff]" /> Contact saved · score 92
            </p>
          </div>
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {["#gel-manicure", "#new-client", "Stage: Booked"].map((t) => (
            <span key={t} className="rounded-md bg-[#eef2ff] px-1.5 py-0.5 text-[9px] font-medium text-[#3730a3]">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Floating: booked */}
      <div className="absolute right-8 bottom-4 hidden items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-[0_24px_50px_-12px_rgb(0_0_30/0.7)] ring-1 ring-black/5 sm:flex">
        <span className="flex size-8 items-center justify-center rounded-full bg-[#22c55e] text-white">
          <Tick className="size-4" />
        </span>
        <span>
          <span className="block text-[11.5px] font-semibold text-[#111827]">Booked · Sat 10:00 AM</span>
          <span className="block text-[9.5px] text-[#6b7280]">At 11:48 PM, while the team slept</span>
        </span>
      </div>
    </div>
  );
}
