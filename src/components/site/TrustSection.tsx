import {
  Bell,
  Globe2,
  Lock,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Trash2,
  UserCheck,
  Users,
} from "lucide-react";

import { Reveal } from "@/components/site/Reveal";

const callouts = [
  {
    icon: Lock,
    tint: "bg-tint-blue",
    title: "Encrypted, coming and going",
    body: "Health notes, reports, medicine records and location are sent over encrypted connections and stored encrypted at rest.",
  },
  {
    icon: Users,
    tint: "bg-tint-green",
    title: "Only your family circle",
    body: "Data is visible to the people your parent invites. Nothing is sold, rented or shared with advertisers.",
  },
  {
    icon: MapPin,
    tint: "bg-tint-amber",
    title: "Location only when it matters",
    body: "Live location is shared during an SOS or a suspected fall, not all day. Your parent can see every time it was shared.",
  },
  {
    icon: UserCheck,
    tint: "bg-tint-purple",
    title: "Your parent stays in control",
    body: "They can see who is in the circle, remove a person, mute a reminder or turn off a feature at any time.",
  },
  {
    icon: Globe2,
    tint: "bg-tint-neutral",
    title: "Built for two countries at once",
    body: "Alerts arrive in your timezone while your parent is looked after in theirs, and every screen reads in 20+ languages.",
  },
  {
    icon: Trash2,
    tint: "bg-tint-red",
    title: "Leave and take your data",
    body: "Export the full history whenever you want. Ask us to delete the account and everything in it goes with it.",
  },
];

const emergencySteps = [
  {
    step: "1",
    title: "Your manager is assigned",
    body: "Choose Global Care. A dedicated account manager is assigned to your parent and stays with you from day one.",
  },
  {
    step: "2",
    title: "We collect the details",
    body: "Your manager reaches out by call or email to gather your parent’s address, caregiver contacts, medical notes and any special instructions.",
  },
  {
    step: "3",
    title: "You reach out in an emergency",
    body: "If something feels wrong, you message or call your manager. They act immediately on your behalf.",
  },
  {
    step: "4",
    title: "Your parent is called first",
    body: "The manager tries your parent directly. If they answer, the situation is checked and resolved together.",
  },
  {
    step: "5",
    title: "Then the caregiver or neighbour",
    body: "If your parent does not answer, the manager calls the listed caregiver or nearby neighbour to check on them.",
  },
  {
    step: "6",
    title: "Local authorities are notified",
    body: "If nobody answers and the situation is serious, the manager contacts the local police, ambulance or fire brigade in your parent’s area.",
  },
];


const practices = [
  "Encryption in transit and at rest for health, report and location data",
  "Sign in with email or Google, with your session on your own device",
  "Access limited to the family circle your parent invites, per parent",
  "Emergency audio and location kept for the incident record, then removable on request",
  "No selling, renting or ad targeting with family data, ever",
  "Data export and account deletion on request from the account owner",
];

export function TrustSection() {
  return (
    <section id="trust" className="cv-auto mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-4 sm:px-5">
      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-soft">
          <ShieldCheck className="size-4 shrink-0 text-primary" strokeWidth={2} />
          Trust and safety
        </span>
        <h2 className="mt-5 text-[28px] font-bold leading-tight sm:text-[40px]">
          Their life, not our data set.{" "}
          <span className="text-primary">Here is exactly how it works.</span>
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          You are handing us your parent's health, home and whereabouts from another
          country. That deserves plain answers, not a policy nobody reads.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {callouts.map((c, i) => (
          <Reveal
            key={c.title}
            delay={i * 70}
            className="rounded-4xl bg-card p-6 shadow-soft sm:p-7"
          >
            <span className={`flex size-11 items-center justify-center rounded-2xl ${c.tint}`}>
              <c.icon className="size-5 text-foreground/80" strokeWidth={1.9} />
            </span>
            <h3 className="mt-5 text-[17px] font-bold">{c.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{c.body}</p>
          </Reveal>
        ))}
      </div>

      {/* Emergency response flow */}
      <Reveal className="mt-6 rounded-4xl bg-tint-neutral p-6 shadow-soft sm:p-10">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-soft">
            <PhoneCall className="size-4 shrink-0 text-foreground/80" strokeWidth={2} />
            What happens in an emergency
          </span>
          <h3 className="mt-5 text-[24px] font-bold leading-tight sm:text-[30px]">
            Six steps, from signup to emergency help.
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            Your dedicated manager is there before anything goes wrong, so the chain is already clear when it matters.
          </p>
        </div>

        <div className="mt-8">
          <ol className="relative">
            {emergencySteps.map((s, i) => (
              <li key={s.step} className="relative flex gap-4 pb-6 last:pb-0">
                <div className="flex flex-col items-center">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-soft">
                    {s.step}
                  </span>
                  {i < emergencySteps.length - 1 && (
                    <div className="mt-2 w-px flex-1 border-l-2 border-dashed border-border/80" />
                  )}
                </div>
                <div className="rounded-3xl bg-card p-5 shadow-soft">
                  <p className="text-[16px] font-semibold">{s.title}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-6 flex items-start gap-2 text-sm text-muted-foreground">
          <Bell className="mt-0.5 size-4 shrink-0" strokeWidth={2} />
          myFamily365 supports your family in an emergency. It does not replace your local
          emergency number, and anyone nearby should still call it directly.
        </p>
      </Reveal>


      {/* Security and data handling summary */}
      <Reveal className="mt-6 grid gap-8 rounded-4xl bg-card p-6 shadow-soft sm:p-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="flex size-11 items-center justify-center rounded-2xl bg-tint-blue">
            <ShieldCheck className="size-5 text-foreground/80" strokeWidth={1.9} />
          </span>
          <h3 className="mt-5 text-[24px] font-bold leading-tight sm:text-[30px]">
            Security and data handling, in plain words
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            This is what we do today, written by the myFamily365 team. We are not claiming
            any certification or audit we have not completed, and we will update this page
            as that changes.
          </p>
        </div>
        <ul className="space-y-3">
          {practices.map((p) => (
            <li key={p} className="flex items-start gap-3 rounded-2xl bg-muted/50 px-4 py-3 text-[15px]">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={2.4} />
              <span className="text-foreground/80">{p}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
