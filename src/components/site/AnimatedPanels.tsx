import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Check, Mic, Phone, Pill, Send, Hourglass } from "lucide-react";

/**
 * Animated pieces of the myFamily365 app for the feature sections: messages
 * arrive, a parent asks and the assistant answers, a medicine gets approved,
 * an SOS goes out. Each one plays when it scrolls into view, loops, pauses
 * off screen, and shows its finished state for people who prefer less motion.
 * Sizes use "u" units (1u = 1/330 of the panel width) so they scale cleanly.
 * The family is made up: Mom, Son, Sister, Dad.
 */

const C = {
  bg: "#F2F2F7",
  card: "#FFFFFF",
  ink: "#0B0B0F",
  sub: "#8A8A90",
  line: "#ECECF1",
  green: "#0E9F6E",
  mine: "#DDF3E8",
  sos: "#C9261D",
};

const px = (n: number) => `calc(${n} * var(--u))`;

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ engine */

/**
 * Steps through `durations` (ms per stage) while the panel is on screen, then
 * holds the last stage, then restarts. `run` changes on each restart so the
 * caller can remount and replay from a clean state.
 */
function useStages(durations: number[], hold = 3800) {
  const ref = useRef<HTMLDivElement | null>(null);
  const last = durations.length;
  const [stage, setStage] = useState(0);
  const [run, setRun] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion()) {
      setStage(last);
      return;
    }
    const wait = stage < last ? (durations[stage] ?? 800) : hold;
    const id = setTimeout(() => {
      if (stage < last) setStage(stage + 1);
      else {
        setStage(0);
        setRun((r) => r + 1);
      }
    }, wait);
    return () => clearTimeout(id);
    // durations is a stable module-level or memoised list for each panel
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, stage, run]);

  return { ref, stage, run };
}

/** Types `text` out one character at a time from the moment it mounts. */
function Typed({ text, speed = 30 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return <>{text.slice(0, n)}</>;
}

function Dots({ color = C.sub }: { color?: string }) {
  return (
    <span className="inline-flex items-center" style={{ gap: px(4), height: px(14) }} aria-label="typing">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="animate-dot rounded-full"
          style={{ width: px(6), height: px(6), background: color, animationDelay: `${i * 0.18}s` }}
        />
      ))}
    </span>
  );
}

/** Sets the container-relative unit and hands the ref to the engine. */
function Frame({
  children,
  rootRef,
  tone = C.bg,
  className = "",
}: {
  children: ReactNode;
  rootRef: React.Ref<HTMLDivElement>;
  tone?: string;
  className?: string;
}) {
  return (
    <div
      ref={rootRef}
      className={`mx-auto w-full max-w-[360px] overflow-hidden rounded-[28px] border border-black/5 shadow-lift ${className}`}
      style={{ containerType: "inline-size", background: tone }}
    >
      <div
        style={
          {
            ["--u"]: "calc(100cqw / 330)",
            fontFamily: "var(--font-sans)",
            textAlign: "left",
            color: C.ink,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}

function Initial({ letter, size = 26, bg = "#DCE9E2", fg = "#3E7A60" }: { letter: string; size?: number; bg?: string; fg?: string }) {
  return (
    <span
      className="flex shrink-0 items-center justify-center rounded-full font-bold"
      style={{ width: px(size), height: px(size), background: bg, color: fg, fontSize: px(size * 0.42) }}
    >
      {letter}
    </span>
  );
}

/* ------------------------------------------------------------- family chat */

type Msg = { who?: string; mine?: boolean; text: string; time: string };

const chat: Msg[] = [
  { who: "Mom", text: "Took Metformin (8:00 AM)", time: "8:04 AM" },
  { mine: true, text: "Mom, don't forget your evening walk", time: "10:05 AM" },
  { who: "Mom", text: "Yes dear, going at 5", time: "10:20 AM" },
  { who: "Sister", text: "Called Mom, she is doing well", time: "1:20 PM" },
  { mine: true, text: "I approved Vitamin D for Mom", time: "5:29 PM" },
];

// stage 0 wait, then per message: [typing, shown]
const chatDurations = [700, ...chat.flatMap((m) => [m.mine ? m.text.length * 34 + 500 : 1000, 1000])];

function Bubble({ m }: { m: Msg }) {
  return (
    <div className={`seq-in flex ${m.mine ? "justify-end" : "justify-start"}`}>
      <div
        style={{
          maxWidth: "82%",
          padding: `${px(7)} ${px(12)}`,
          borderRadius: px(16),
          background: m.mine ? C.mine : C.card,
        }}
      >
        {m.who ? <p style={{ fontSize: px(10), fontWeight: 700, color: C.sub }}>{m.who}</p> : null}
        <p style={{ fontSize: px(14), lineHeight: 1.35 }}>{m.text}</p>
        <p className="text-right" style={{ fontSize: px(9), color: C.sub }}>
          {m.time}
        </p>
      </div>
    </div>
  );
}

export function ChatPanel() {
  const { ref, stage, run } = useStages(chatDurations);
  const typingIdx = chat.findIndex((_, i) => stage === 2 * i + 1);
  const typing = typingIdx >= 0 ? chat[typingIdx] : undefined;

  return (
    <Frame rootRef={ref}>
      <div key={run}>
        <div style={{ padding: `${px(16)} ${px(16)} ${px(8)}` }}>
          <p style={{ fontSize: px(19), fontWeight: 800 }}>Family</p>
          <p style={{ fontSize: px(11), color: C.sub }}>Dad, Mom, Sister, You</p>
        </div>

        <div
          className="flex flex-col justify-end overflow-hidden"
          style={{ height: px(262), gap: px(8), padding: `0 ${px(14)}` }}
        >
          {chat.map((m, i) => (stage >= 2 * i + 2 ? <Bubble key={i} m={m} /> : null))}
          {typing && !typing.mine ? (
            <div className="seq-in flex justify-start">
              <div style={{ padding: `${px(8)} ${px(14)}`, borderRadius: px(16), background: C.card }}>
                <p style={{ fontSize: px(10), fontWeight: 700, color: C.sub }}>{typing.who}</p>
                <Dots />
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex items-center" style={{ gap: px(8), padding: px(12) }}>
          <div
            className="flex-1 truncate"
            style={{
              padding: `${px(10)} ${px(14)}`,
              borderRadius: px(20),
              background: C.card,
              fontSize: px(13),
              color: typing?.mine ? C.ink : C.sub,
              minHeight: px(38),
            }}
          >
            {typing?.mine ? <Typed key={typingIdx} text={typing.text} speed={34} /> : "Message the family"}
          </div>
          <span
            className="flex items-center justify-center rounded-full transition-colors duration-300"
            style={{ width: px(38), height: px(38), background: typing?.mine ? C.green : "#C7C7CC", color: "#fff" }}
          >
            <Send style={{ width: px(16), height: px(16) }} strokeWidth={2.2} />
          </span>
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------- ask + answer */

const QUESTION = "Which medicine do I take now?";
const ANSWER = "Nothing is due right now. Your next medicine is Metformin at 8:00 PM, then Amlodipine at 9:00 PM.";
const askDurations = [600, QUESTION.length * 40 + 700, 1100, ANSWER.length * 24 + 500];

export function AskPanel() {
  const { ref, stage, run } = useStages(askDurations);
  const listening = stage === 1;
  const speaking = stage === 3;
  return (
    <Frame rootRef={ref}>
      <div key={run} style={{ padding: px(16) }}>
        <div style={{ height: px(232) }}>
          {stage >= 1 ? (
            <div className="seq-in flex justify-end">
              <p style={{ maxWidth: "88%", padding: `${px(10)} ${px(14)}`, borderRadius: px(18), background: C.mine, fontSize: px(14) }}>
                <Typed text={QUESTION} speed={40} />
              </p>
            </div>
          ) : null}
          {stage === 2 ? (
            <div className="seq-in" style={{ marginTop: px(10) }}>
              <p className="inline-block" style={{ padding: `${px(12)} ${px(16)}`, borderRadius: px(18), background: C.card }}>
                <Dots />
              </p>
            </div>
          ) : null}
          {stage >= 3 ? (
            <p
              className="seq-in"
              style={{ marginTop: px(10), maxWidth: "94%", padding: px(14), borderRadius: px(18), background: C.card, fontSize: px(15), fontWeight: 600, lineHeight: 1.4 }}
            >
              <Typed text={ANSWER} speed={24} />
            </p>
          ) : null}
        </div>

        <div className="flex flex-col items-center" style={{ gap: px(6), paddingBottom: px(4) }}>
          <div className="relative flex items-center justify-center" style={{ width: px(104), height: px(104) }}>
            {listening || speaking ? (
              <span className="animate-mic-ring absolute inset-0 rounded-full" style={{ background: "rgba(14,159,110,.3)" }} />
            ) : null}
            <span
              className="relative flex items-center justify-center rounded-full transition-transform duration-300"
              style={{ width: px(74), height: px(74), background: C.green, color: "#fff", transform: listening ? "scale(1.08)" : "none" }}
            >
              <Mic style={{ width: px(32), height: px(32) }} strokeWidth={2} />
            </span>
          </div>
          <p style={{ fontSize: px(11), color: C.sub, minHeight: px(14) }}>
            {listening ? "Listening…" : speaking ? "Answering out loud…" : "Tap to talk"}
          </p>
        </div>
      </div>
    </Frame>
  );
}

/* ---------------------------------------------------------------- medicines */

const meds: [string, string][] = [
  ["Metformin · 500 mg", "8:00 AM, 8:00 PM"],
  ["Amlodipine · 5 mg", "9:00 PM"],
  ["Calcium · 500 mg", "1:00 PM"],
];
const medDurations = [1000, 900, 1400, 2400];

export function MedicinesPanel() {
  const { ref, stage, run } = useStages(medDurations);
  const pressed = stage === 1;
  const approved = stage >= 2;
  return (
    <Frame rootRef={ref}>
      <div key={run} style={{ padding: px(16) }}>
        <div
          style={{
            display: "grid",
            gridTemplateRows: approved ? "0fr" : "1fr",
            opacity: approved ? 0 : 1,
            transition: "grid-template-rows .6s cubic-bezier(.22,1,.36,1), opacity .4s",
          }}
        >
          <div style={{ overflow: "hidden" }}>
            <p style={{ fontSize: px(19), fontWeight: 800 }}>Needs your approval</p>
            <div style={{ margin: `${px(10)} 0 ${px(16)}`, padding: px(14), borderRadius: px(20), background: C.card }}>
              <div className="flex items-center" style={{ gap: px(12) }}>
                <span className="flex items-center justify-center" style={{ width: px(44), height: px(44), borderRadius: px(14), background: "#FFF0D6", color: "#E8A21A" }}>
                  <Hourglass style={{ width: px(22), height: px(22) }} strokeWidth={2.2} />
                </span>
                <div>
                  <p style={{ fontSize: px(16), fontWeight: 700 }}>Vitamin D · 1000 IU</p>
                  <p style={{ fontSize: px(12), color: C.sub }}>Scanned by Mom</p>
                </div>
              </div>
              <div
                className="flex items-center justify-center transition-all duration-300"
                style={{
                  marginTop: px(12),
                  height: px(46),
                  borderRadius: px(23),
                  background: pressed ? C.green : C.ink,
                  color: "#fff",
                  fontSize: px(15),
                  fontWeight: 700,
                  gap: px(6),
                  transform: pressed ? "scale(.96)" : "none",
                }}
              >
                {pressed ? <Check style={{ width: px(18), height: px(18) }} strokeWidth={3} /> : null}
                {pressed ? "Approved" : "Approve"}
              </div>
            </div>
          </div>
        </div>

        <p style={{ margin: `0 0 ${px(10)}`, fontSize: px(19), fontWeight: 800 }}>On the schedule</p>
        <div style={{ borderRadius: px(20), background: C.card, overflow: "hidden" }}>
          {approved ? (
            <div className="seq-in flex items-center" style={{ gap: px(12), padding: px(14), background: "#E7F7EF" }}>
              <Pill style={{ width: px(20), height: px(20), color: C.green }} strokeWidth={2} />
              <div className="flex-1">
                <p style={{ fontSize: px(15), fontWeight: 700 }}>Vitamin D · 1000 IU</p>
                <p style={{ fontSize: px(12), color: C.sub }}>8:00 AM</p>
              </div>
              <Check style={{ width: px(18), height: px(18), color: C.green }} strokeWidth={3} />
            </div>
          ) : null}
          {meds.map(([n, t], i) => (
            <div
              key={n}
              className="flex items-center"
              style={{ gap: px(12), padding: px(14), borderTop: i || approved ? `1px solid ${C.line}` : "none" }}
            >
              <Pill style={{ width: px(20), height: px(20), color: C.sub }} strokeWidth={2} />
              <div className="flex-1">
                <p style={{ fontSize: px(15), fontWeight: 700 }}>{n}</p>
                <p style={{ fontSize: px(12), color: C.sub }}>{t}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ minHeight: px(48), marginTop: px(12) }}>
          {stage >= 3 ? (
            <p
              className="seq-in flex items-center"
              style={{ gap: px(8), padding: `${px(10)} ${px(14)}`, borderRadius: px(16), background: C.ink, color: "#fff", fontSize: px(13) }}
            >
              <Check style={{ width: px(15), height: px(15), color: "#5BE0A5" }} strokeWidth={3} />
              Mom was told: Vitamin D approved
            </p>
          ) : null}
        </div>
      </div>
    </Frame>
  );
}

/* ---------------------------------------------------------------------- SOS */

const sosDurations = [700, 900, 900, 900, 1000, 800, 800, 1000];
const sosRows = ["Son", "Sister", "Dad"];

export function SosPanel() {
  const { ref, stage, run } = useStages(sosDurations);
  const counting = stage >= 1 && stage <= 3;
  const alerted = stage >= 4;
  return (
    <Frame rootRef={ref} tone={C.sos}>
      <div key={run} className="text-center" style={{ padding: `${px(28)} ${px(20)} ${px(22)}`, color: "#fff", minHeight: px(430) }}>
        <div style={{ height: px(214) }}>
          {!alerted ? (
            <div key={stage} className="seq-in">
              <p style={{ marginTop: px(8), fontSize: px(14), opacity: 0.9 }}>
                {counting ? "SOS pressed. Alerting your family in" : "Mom is on her home screen"}
              </p>
              <p style={{ fontSize: px(120), fontWeight: 800, lineHeight: 1.05 }}>{counting ? 4 - stage : "SOS"}</p>
              <p
                className="mx-auto inline-block"
                style={{ marginTop: px(8), padding: `${px(8)} ${px(22)}`, borderRadius: px(20), border: "1.5px solid rgba(255,255,255,.7)", fontSize: px(13), fontWeight: 700 }}
              >
                {counting ? "Cancel" : " "}
              </p>
            </div>
          ) : (
            <div className="seq-in">
              <p style={{ fontSize: px(60), fontWeight: 800, lineHeight: 1, letterSpacing: "0.02em" }}>SOS</p>
              <div className="relative mx-auto flex items-center justify-center" style={{ marginTop: px(16), width: px(96), height: px(96) }}>
                <span className="animate-mic-ring absolute inset-0 rounded-full" style={{ background: "rgba(255,255,255,.4)" }} />
                <span
                  className="relative flex items-center justify-center rounded-full font-bold"
                  style={{ width: px(84), height: px(84), background: "#F3D9D6", color: C.sos, fontSize: px(34), border: `${px(3)} solid #fff` }}
                >
                  M
                </span>
              </div>
              <p style={{ marginTop: px(10), fontSize: px(22), fontWeight: 800 }}>Mom needs help now</p>
            </div>
          )}
        </div>

        <div className="flex flex-col" style={{ gap: px(8), minHeight: px(146), marginTop: px(8) }}>
          {sosRows.map((n, i) =>
            stage >= 5 + i ? (
              <div
                key={n}
                className="seq-in flex items-center justify-between"
                style={{ padding: `${px(10)} ${px(14)}`, borderRadius: px(16), background: "rgba(255,255,255,.16)", fontSize: px(14), fontWeight: 600 }}
              >
                <span className="flex items-center" style={{ gap: px(8) }}>
                  <Phone style={{ width: px(15), height: px(15) }} strokeWidth={2.4} /> {n}
                </span>
                <span className="flex items-center" style={{ gap: px(5), fontSize: px(12), opacity: 0.95 }}>
                  <Check style={{ width: px(14), height: px(14) }} strokeWidth={3} /> Alerted
                </span>
              </div>
            ) : null,
          )}
        </div>
      </div>
    </Frame>
  );
}

/* -------------------------------------------------------------------- today */

const SUMMARY =
  "Mom checked in at 4:10 PM with a heart rate of 72 and blood pressure of 128/82. She walked 4,300 steps and slept 6 hours and 5 minutes. All 3 medicines are on track.";
const todayDurations = [700, 1600, SUMMARY.length * 20 + 600];
const bars: [string, string, number, string][] = [
  ["4.3k", "Steps", 72, "#2F6BFF"],
  ["6.1h", "Sleep", 62, "#1FBF8F"],
  ["90", "Wellness", 92, "#34C759"],
];

export function TodayPanel() {
  const { ref, stage, run } = useStages(todayDurations);
  return (
    <Frame rootRef={ref}>
      <div key={run} style={{ padding: px(16) }}>
        <p style={{ marginBottom: px(10), fontSize: px(19), fontWeight: 800 }}>Today</p>
        <div className="flex" style={{ gap: px(10), padding: px(12), borderRadius: px(22), background: C.card }}>
          {bars.map(([v, l, h, col]) => (
            <div key={l} className="flex-1 text-center">
              <div className="relative overflow-hidden" style={{ height: px(104), borderRadius: px(14), background: "#EFEFF2" }}>
                <div
                  className="absolute inset-x-0 bottom-0 flex items-end justify-center"
                  style={{
                    height: stage >= 1 ? `${h}%` : "0%",
                    transition: "height 1.1s cubic-bezier(.22,1,.36,1)",
                    background: col,
                    borderRadius: px(14),
                    paddingBottom: px(8),
                    color: "#fff",
                    fontSize: px(13),
                    fontWeight: 700,
                    opacity: stage >= 1 ? 1 : 0,
                  }}
                >
                  {v}
                </div>
              </div>
              <p style={{ marginTop: px(6), fontSize: px(11), color: C.sub }}>{l}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: px(12), padding: px(16), borderRadius: px(22), background: C.card, minHeight: px(124) }}>
          <p style={{ fontSize: px(12), fontWeight: 800 }}>Summary</p>
          <p style={{ marginTop: px(6), fontSize: px(13.5), lineHeight: 1.5 }}>
            {stage >= 2 ? <Typed text={SUMMARY} speed={20} /> : <Dots />}
          </p>
        </div>
      </div>
    </Frame>
  );
}
