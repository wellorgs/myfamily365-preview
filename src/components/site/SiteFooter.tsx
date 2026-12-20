import { asset } from "@/lib/site";

const logoUrl = asset("favicon.png");


export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-5">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
        <p className="flex items-center gap-2.5 text-center sm:text-left">
          <img
            src={logoUrl}
            alt="myFamily365 logo"
            width={24}
            height={24}
            loading="lazy"
            className="size-6 shrink-0 object-contain"
          />
          <span>© {new Date().getFullYear()} myFamily365. Be sure about your parents, all 365 days.</span>
        </p>
        <a
          href="mailto:care@myfamily365.online"
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary transition-colors hover:bg-primary/15 hover:text-primary"
        >
          care@myfamily365.online
        </a>
      </div>
    </footer>
  );
}

