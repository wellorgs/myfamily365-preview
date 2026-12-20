import { useRef } from "react";

import { asset } from "@/lib/site";

/**
 * Hero phones: two real myFamily365 screens (iPhone captures; names changed to
 * Mom, Son and so on) in a plain bezel. Images live in /public/screens as webp.
 */

function Phone({ src, alt, className }: { src: string; alt: string; className: string }) {
  return (
    <div
      className={`rounded-[2.6rem] bg-gradient-to-b from-foreground/70 via-foreground/90 to-foreground/70 p-[3px] shadow-lift ${className}`}
    >
      <div className="rounded-[2.5rem] bg-foreground p-[5px] sm:p-[7px]">
        <img
          src={src}
          alt={alt}
          width={600}
          height={1304}
          loading="eager"
          decoding="async"
          draggable={false}
          className="block h-auto w-full rounded-[2rem] bg-background"
        />
      </div>
    </div>
  );
}

const SIZE = "w-[150px] min-[420px]:w-[170px] sm:w-[240px] lg:w-[196px] xl:w-[232px]";

/**
 * Parent phone and family phone. They rise into place once, then tilt a few
 * degrees toward the mouse (desktop only), instead of bobbing up and down.
 */
export function HeroPhones() {
  const root = useRef<HTMLDivElement | null>(null);

  const tilt = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !root.current) return;
    const r = root.current.getBoundingClientRect();
    root.current.style.setProperty("--mx", String(((e.clientX - r.left) / r.width - 0.5) * 2));
    root.current.style.setProperty("--my", String(((e.clientY - r.top) / r.height - 0.5) * 2));
  };
  const rest = () => {
    root.current?.style.setProperty("--mx", "0");
    root.current?.style.setProperty("--my", "0");
  };

  return (
    <div ref={root} onPointerMove={tilt} onPointerLeave={rest} className="relative">
      <div
        aria-hidden
        className="glow-soft pointer-events-none absolute inset-x-6 bottom-6 top-16 rounded-[3rem] bg-accent/70 blur-3xl"
      />
      <div className="relative flex items-end justify-center gap-5 sm:gap-10 lg:gap-6 xl:gap-8">
        <figure className="phone-in" style={{ animationDelay: "120ms" }}>
          <div className="phone-tilt" style={{ ["--depth" as string]: 1 }}>
            <div className="-rotate-3 translate-y-4 sm:translate-y-6">
              <Phone src={asset("screens/parent-home.webp")} alt="Parent view of the myFamily365 app" className={SIZE} />
            </div>
          </div>
          <figcaption className="mt-7 text-center text-[13px] font-medium text-muted-foreground sm:mt-9">
            Parent view
          </figcaption>
        </figure>

        <figure className="phone-in" style={{ animationDelay: "300ms" }}>
          <div className="phone-tilt" style={{ ["--depth" as string]: 1.5 }}>
            <div className="rotate-3">
              <Phone src={asset("screens/family-home.webp")} alt="Child view of the myFamily365 app" className={SIZE} />
            </div>
          </div>
          <figcaption className="mt-4 text-center text-[13px] font-medium text-muted-foreground sm:mt-5">
            Child view
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
