import type { LucideIcon } from "lucide-react";
import { AskPanel, ChatPanel, MedicinesPanel, SosPanel, TodayPanel } from "@/components/site/AnimatedPanels";
import { Reveal } from "@/components/site/Reveal";

import { Check, HeartPulse, Pill, ShieldAlert, Sparkles, Users } from "lucide-react";

type Section = {
  id: string;
  eyebrow: string;
  icon: LucideIcon;
  tint: string;
  title: string;
  emphasis: string;
  body: string;
  points: string[];
  proof: { value: string; label: string };
  visual: React.ReactNode;
};

/* ---------- content ---------- */

const sections: Section[] = [
  {
    id: "medicines",
    eyebrow: "Medication",
    icon: Pill,
    tint: "bg-tint-blue",
    title: "Medicines that",
    emphasis: "actually get taken.",
    body: "One card. One big button. The moment your parent taps “I took it”, everyone in the circle sees it, so you stop asking, and they stop feeling watched.",
    points: [
      "Photo-based pill cards, readable without glasses",
      "Missed-dose alert only after a gentle second nudge",
      "Refill running low? The family knows a week early",
    ],
    proof: { value: "94%", label: "adherence in pilot families" },
    visual: <MedicinesPanel />,
  },
  {
    id: "wellness",
    eyebrow: "Daily wellness",
    icon: HeartPulse,
    tint: "bg-tint-green",
    title: "One number that tells you",
    emphasis: "everything is fine.",
    body: "Meds, movement, sleep and hydration folded into a single score. Green means get on with your day. Amber means look a little closer, now, not at the next hospital visit.",
    points: [
      "Trends that surface change before it becomes a crisis",
      "No wearables required, the phone is enough",
      "Shareable summary for the next doctor appointment",
    ],
    proof: { value: "7 days", label: "of early-warning signal, on average" },
    visual: <TodayPanel />,
  },
  {
    id: "sos",
    eyebrow: "Emergency",
    icon: ShieldAlert,
    tint: "bg-tint-red",
    title: "When seconds matter,",
    emphasis: "nobody has to make a call.",
    body: "One press starts a countdown, then everyone in the family circle is alerted at once, with live location on a map and emergency audio recording so the closest person knows exactly what is happening.",
    points: [
      "Always on screen, impossible to miss",
      "Alerts the whole family circle, not just one person",
      "Live location and emergency audio recording attached",
    ],
    proof: { value: "< 8s", label: "from press to family alerted" },
    visual: <SosPanel />,
  },
  {
    id: "companion",
    eyebrow: "AI companion",
    icon: Sparkles,
    tint: "bg-tint-purple",
    title: "Speaks their language.",
    emphasis: "Literally.",
    body: "For parents who do not like typing, everything works by voice in 20+ languages and dialects. Ask about today's medicines, call a son abroad, set a reminder. It answers out loud, patiently.",
    points: [
      "English, Spanish, Arabic, Hindi, Tamil, Bengali and many more",
      "Repeats and rephrases without ever sounding impatient",
      "Reads out family messages and appointment changes",
    ],
    proof: { value: "20+", label: "languages, voice in and voice out" },
    visual: <AskPanel />,
  },
  {
    id: "family",
    eyebrow: "Family sync",
    icon: Users,
    tint: "bg-tint-amber",
    title: "Siblings, finally",
    emphasis: "on the same page.",
    body: "One shared timeline for doses, appointments, notes and alerts. No more three-way WhatsApp threads, duplicated doctor calls, or “I thought you were handling it”.",
    points: [
      "Invite siblings, carers and doctors with the right access",
      "Assign who's on point for each appointment",
      "Everything logged, nothing depending on memory",
    ],
    proof: { value: "1 timeline", label: "instead of five group chats" },
    visual: <ChatPanel />,
  },
];

export function FeatureSections() {
  return (
    <section id="features" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 pt-14 text-center sm:px-5 sm:pt-16">
        <h2 className="mx-auto max-w-3xl text-[28px] font-bold leading-tight sm:text-4xl">
          Everything care needs.
          <span className="text-muted-foreground"> Nothing it doesn't.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Five things families told us they'd pay for. Each one built to be used every
          single day, by people who do not like apps.
        </p>
      </div>


      {sections.map((s, index) => (
        <div key={s.id} id={s.id} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-6 sm:px-5 sm:py-8">
          <div className="grid items-center gap-8 rounded-4xl bg-tint-neutral p-5 shadow-soft sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
            <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
              <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-soft">
                <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${s.tint}`}>
                  <s.icon className="size-3.5 text-foreground/80" strokeWidth={2} />
                </span>
                {s.eyebrow}
              </span>
              <h3 className="mt-5 text-[26px] font-bold leading-[1.12] sm:text-[34px] lg:text-[40px]">
                {s.title} <span className="text-primary">{s.emphasis}</span>
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{s.body}</p>
              <ul className="mt-6 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-[15px]">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-card shadow-soft">
                      <Check className="size-3 text-success" strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-t border-border/60 pt-6">
                <p className="whitespace-nowrap text-3xl font-bold tracking-tight">{s.proof.value}</p>
                <p className="text-sm text-muted-foreground">{s.proof.label}</p>
              </div>
            </div>

            <Reveal className={index % 2 === 1 ? "lg:order-1" : ""}>
              {s.visual}
            </Reveal>

          </div>
        </div>
      ))}

    </section>
  );
}
