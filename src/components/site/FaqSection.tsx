import { HelpCircle } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/site/Reveal";

export const faqs = [
  {
    question: "When does it launch, and what does it cost?",
    answer:
      "We are letting families in a batch at a time, starting with the waitlist. Join now and we will email you when it is your turn. The first 100 families get the Plus plan for $3.99 a month, for as long as they stay subscribed.",
  },
  {
    question: "Is the Free plan really free?",
    answer:
      "Yes. Free covers one parent with SOS, medicine reminders and the daily check-in. It shows ads. Paid plans remove the ads and add longer history, more parents and the Reach call.",
  },
  {
    question: "What happens when my parent presses SOS?",
    answer:
      "A short countdown starts, so a stray tap can be cancelled. Then your whole family circle gets the alert on their phones, with a button to call your parent, and the neighbour you chose gets a phone call. myFamily365 does not replace your local emergency number, so call it first if you can.",
  },
  {
    question: "Does it detect falls?",
    answer:
      "Yes, while the app is open on your parent’s phone. If it senses a hard fall it asks “Are you okay?” and counts down. If nobody answers, your family is alerted. Running in the background is still being worked on.",
  },
  {
    question: "I live in a different country from my parents. What do I get?",
    answer:
      "You pay from your own card and alerts reach you in your time zone. Your parent only installs the app and joins with a code. Global Care adds Reach: an AI voice phones your parent in her language until she answers, and you read what was said. There is no care manager and nobody watching around the clock. It is an app, not a monitoring centre.",
  },
  {
    question: "Which languages does it speak?",
    answer:
      "The voice assistant talks to your parent in her own language, so she can ask a question out loud and hear the answer. The app screens themselves are in English for now.",
  },
  {
    question: "Will my parent’s data stay private?",
    answer:
      "Only the people your parent invites can see it. It is encrypted in transit and at rest, we do not sell it, and location is shared only during an SOS or a suspected fall. You can ask us to delete the account and everything in it.",
  },
];


export function FaqSection() {
  return (
    <section id="faq" className="cv-auto scroll-mt-24 mx-auto max-w-3xl px-4 pb-16 pt-4 sm:px-5">
      <Reveal className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-card px-4 py-2 text-sm font-medium shadow-soft">
          <HelpCircle className="size-4 text-primary" strokeWidth={2} />
          Questions & answers
        </span>
        <h2 className="mt-5 text-[28px] font-bold leading-tight sm:text-[40px]">
          Still thinking it over?
        </h2>
        <p className="mt-3 text-[15px] text-muted-foreground">
          Everything you need to know before joining the waitlist.
        </p>
      </Reveal>

      <Reveal className="mt-10 rounded-4xl bg-card p-2 shadow-soft">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-border px-4 last:border-b-0 sm:px-6"
            >
              <AccordionTrigger className="text-[15px] font-semibold hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>

    </section>
  );
}
