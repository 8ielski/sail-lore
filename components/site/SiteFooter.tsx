import { SITE } from "@/lib/content";

export function SiteFooter({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
  return (
    <footer className={`flex flex-wrap items-center justify-between gap-x-5 gap-y-1 border-t py-5 text-sm ${dark ? "border-paper/15 text-paper/70" : "border-ink/10 text-grey"} ${className}`}>
      <p>© {new Date().getUTCFullYear()} {SITE.author}</p>
      <a href="https://biel.ski/" className={`inline-flex min-h-11 items-center gap-1 underline underline-offset-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 ${dark ? "focus-visible:outline-paper" : "focus-visible:outline-ink"}`}>
        biel.ski <span aria-hidden>↗</span>
      </a>
    </footer>
  );
}
