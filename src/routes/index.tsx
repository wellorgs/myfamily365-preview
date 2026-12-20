import { SITE_URL } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

import heroPhones from "@/assets/hero-phones.webp";
import { HeroPhones } from "@/components/site/AppScreens";

import { FaqSection, faqs } from "@/components/site/FaqSection";
import { FeatureSections } from "@/components/site/FeatureSections";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { Pricing } from "@/components/site/Pricing";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CountUp } from "@/components/site/CountUp";
import { Reveal } from "@/components/site/Reveal";
import { SiteHeader } from "@/components/site/SiteHeader";
import { TrustSection } from "@/components/site/TrustSection";
import { WaitlistForm } from "@/components/site/WaitlistForm";


const HOME_TITLE = "myFamily365 - Be sure about your parents, all 365 days";
const HOME_DESCRIPTION =
  "Join the myFamily365 waitlist, free for the first 100 families. An SOS that keeps calling until someone answers, fall detection, medicine reminders and a daily \u201cthey\u2019re okay\u201d ping. Plans for families living abroad.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: HOME_TITLE },
      { name: "description", content: HOME_DESCRIPTION },
      { property: "og:title", content: HOME_TITLE },
      { property: "og:description", content: HOME_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:description", content: HOME_DESCRIPTION },
    ],

    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      { rel: "preload", as: "image", href: heroPhones, type: "image/webp" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }),
      },
    ],
  }),
  component: Landing,
});


const stats = [
  { to: 1400, suffix: "+", label: "families on the waitlist" },
  { to: 20, suffix: "+", label: "languages supported" },
  { to: 8, prefix: "< ", suffix: "s", label: "average SOS escalation" },
];

function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <MobileCtaBar />

      <main className="pb-16 md:pb-0">
        {/* Hero */}
        <section id="hero" className="hero-bg relative overflow-hidden border-b border-border/60">
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-14 pt-10 sm:px-5 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-20 lg:pb-20 lg:pt-20">
            <div className="text-center lg:text-left">
              <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-sm text-muted-foreground shadow-soft backdrop-blur">
                <span className="size-1.5 rounded-full bg-success" />
                Early access opening soon
              </span>
              <h1 className="animate-rise mt-6 text-[36px] font-bold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[58px] xl:text-6xl">
                Be sure about your parents.
                <br />
                <span className="text-primary">All 365 days.</span>
              </h1>
              <p className="animate-rise mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
                myFamily365 is a calm care app for parents and their children. An SOS that
                keeps calling until someone answers, fall detection, and one line every
                morning that says they are okay. Simple for your parents, complete for you.
              </p>

              <div id="waitlist" className="animate-rise mx-auto mt-8 max-w-lg scroll-mt-24 lg:mx-0">
                <WaitlistForm />
                <p className="shine-pill mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold tracking-tight text-foreground sm:text-sm">
                  <Sparkles className="animate-spark size-4 text-primary" strokeWidth={2} />
                  Free at launch for the first 100 families
                  <span className="hidden font-normal text-muted-foreground sm:inline">No spam, ever.</span>
                </p>
              </div>
            </div>

            <div className="animate-rise relative mx-auto w-full max-w-md lg:max-w-none">
              <HeroPhones />
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-5 md:py-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 90}
                className="rounded-2xl border border-border bg-card px-5 py-7 text-center shadow-soft sm:px-7 sm:py-8"
              >
                <p className="text-3xl font-semibold leading-none sm:text-4xl">
                  <CountUp to={s.to} prefix={s.prefix} suffix={s.suffix} />
                </p>
                <p className="mt-2.5 text-[13px] leading-snug text-muted-foreground sm:text-sm">
                  {s.label}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

{/* Features */}
        <FeatureSections />


        {/* Pricing */}
        <Pricing />

        {/* Trust, security and emergency response */}
        <TrustSection />


        {/* FAQ */}
        <FaqSection />


        {/* Final CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-8 sm:px-5">
          <div className="rounded-4xl bg-primary px-5 py-11 text-center shadow-lift sm:px-8 sm:py-16">
            <h2 className="mx-auto max-w-2xl text-[30px] font-semibold leading-[1.1] tracking-[-0.035em] text-primary-foreground sm:text-[44px]">
              Be there for them, from anywhere.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-primary-foreground/80 sm:text-base">
              Join 1,400+ families getting early access first.
            </p>

            <div className="mx-auto mt-7 max-w-lg">
              <WaitlistForm onPrimary />

            </div>
          </div>
        </section>

      </main>

      <SiteFooter />
    </div>
  );
}
