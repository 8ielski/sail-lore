import {
  Header, Hero, Intro, LoreDefinition, ApparentWind, SeriesCard, Audience, NotesIndex, Connect,
} from "@/components/site/Sections";
import { NoteOverlay } from "@/components/site/NoteView";
import { PrefsProvider, TreatmentSwitch } from "@/lib/prefs";
import { NotesUIProvider } from "@/lib/notes-ui";

/**
 * One shell, two entry points: `/` opens with no note, `/notes/<id>` opens
 * with that note already showing. Introduce the series immediately before
 * its article index, then provide audience and creative-process context.
 */
export function Shell({ initialNoteId = null }: { initialNoteId?: string | null }) {
  return (
    <PrefsProvider>
      <NotesUIProvider initialNoteId={initialNoteId}>
        <Header />
        <TreatmentSwitch />
        <main>
          <Hero />
          <Intro />
          <LoreDefinition />
          <ApparentWind />
          <SeriesCard />
          <NotesIndex />
          <Audience />
          <Connect />
        </main>
        <footer className="flex flex-wrap items-center justify-between gap-3 px-5 py-7 text-[14px] text-grey md:px-12">
          <p>© {new Date().getUTCFullYear()} Stefan Bielski</p>
          <a href="https://biel.ski/" className="text-ink underline underline-offset-4 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            biel.ski <span aria-hidden="true">↗</span>
          </a>
        </footer>
        <NoteOverlay />
      </NotesUIProvider>
    </PrefsProvider>
  );
}
