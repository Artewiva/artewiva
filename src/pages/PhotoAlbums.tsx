import { useEffect, useState } from "react";
import { PageHero, Reveal, SectionTitle } from "../components/ui";

const PHOTOS = [
  { file: "_MAX4906.jpg", alt: "Palco e proiezioni durante uno spettacolo dal vivo" },
  { file: "_MAX4908.jpg", alt: "Artista sul palco tra luci e scenografie" },
  { file: "_MAX4923.jpg", alt: "Musicista con chitarra durante il concerto" },
  { file: "_MAX4933.jpg", alt: "Il palco illuminato durante il live" },
  { file: "_MAX4946.jpg", alt: "Atmosfera del concerto vista dalla sala" },
  { file: "_MAX4954.jpg", alt: "Musicisti in scena sotto le luci rosse" },
  { file: "_MAX4980.jpg", alt: "Strumenti e palco durante l'esibizione" },
  { file: "_MAX4986.jpg", alt: "La band si esibisce davanti alle proiezioni" },
  { file: "_MAX4991.jpg", alt: "Il palco avvolto dalle luci del concerto" },
  { file: "_MAX5002.jpg", alt: "La band sul palco tra luci viola" },
  { file: "_MAX5007.jpg", alt: "Il cantante si esibisce al microfono" },
  { file: "_MAX5012.jpg", alt: "Primo piano del cantante durante il live" },
  { file: "_MAX5025.jpg", alt: "Cantante e musicisti sul palco" },
  { file: "_MAX5039.jpg", alt: "Musicista al microfono sotto le luci di scena" },
  { file: "_MAX5040.jpg", alt: "Batterista e musicista durante il concerto" },
  { file: "_MAX5064.jpg", alt: "Panoramica del palco e della proiezione" },
  { file: "_MAX5066.jpg", alt: "La band al completo durante lo spettacolo" },
  { file: "_MAX5076.jpg", alt: "Musicisti in scena in un momento dell'esibizione" },
  { file: "_MAX5088.jpg", alt: "Chitarrista tra i fumi e le luci colorate" },
  { file: "_MAX5095.jpg", alt: "Chitarristi sul palco durante il live" },
  { file: "_MAX5115.jpg", alt: "La batteria sul palco" },
  { file: "_MAX5136.jpg", alt: "Proiezioni e musicisti durante il concerto" },
  { file: "_MAX5146.jpg", alt: "Scena finale con band e proiezioni" },
].map((photo) => ({ ...photo, src: `/${photo.file}` }));

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5"
    >
      <path
        d={direction === "left" ? "M15 18 9 12l6-6" : "m9 18 6-6-6-6"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function PhotoAlbums() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activePhoto = activeIndex === null ? null : PHOTOS[activeIndex];

  const close = () => setActiveIndex(null);
  const go = (direction: -1 | 1) => {
    setActiveIndex((current) =>
      current === null ? null : (current + direction + PHOTOS.length) % PHOTOS.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") go(-1);
      if (event.key === "ArrowRight") go(1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex]);

  return (
    <main>
      <PageHero
        kicker="Archivio fotografico"
        title="La musica, fermata in uno scatto."
        sub="Una selezione di immagini dal vivo: palco, artisti e dettagli di una serata raccontati attraverso l'obiettivo."
        img={PHOTOS[11].src}
      />

      <section className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
        <div className="flex flex-col gap-8 border-b border-ink-950/10 pb-9 sm:flex-row sm:items-end sm:justify-between">
          <SectionTitle
            kicker="Album fotografici"
            title="Live, senza filtri."
            sub="Entra nell'album e scorri il racconto: 23 fotografie raccolte in una galleria, da guardare a tutto schermo."
          />
          <div className="flex shrink-0 items-center gap-3 text-sm text-ink-900/55">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-50 text-brand-600 ring-1 ring-brand-100">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.6" />
                <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
                <path d="m21 15-5-5L5 21" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
            </span>
            <span><strong className="block text-ink-950">23 scatti</strong>Fotografia live</span>
          </div>
        </div>

        <article className="mt-10 overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_70px_-45px_rgba(12,11,15,0.45)] ring-1 ring-ink-950/5">
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative block h-64 w-full overflow-hidden text-left sm:h-[26rem] lg:h-[34rem]"
            aria-label="Apri l'album fotografico Live, senza filtri"
          >
            <img
              src={PHOTOS[11].src}
              alt={PHOTOS[11].alt}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent" />
            <span className="absolute left-5 top-5 rounded-full bg-white/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:left-8 sm:top-8">
              Reportage · Live music
            </span>
            <div className="absolute inset-x-5 bottom-6 flex items-end justify-between gap-4 text-white sm:inset-x-8 sm:bottom-8">
              <div>
                <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">Live, senza filtri.</h2>
                <p className="mt-2 text-sm text-white/70 sm:text-base">Palermo 5 dicembre 2026, The Fab Experience and friends live al Teatro Golden.</p>
              </div>
              <span className="hidden h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-500 text-xl transition group-hover:scale-110 sm:grid" aria-hidden="true">↗</span>
            </div>
          </button>
          <div className="flex flex-col gap-4 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div className="flex items-center gap-3 text-sm text-ink-900/55">
              <span className="font-semibold text-ink-950">ArteWiva</span>
              <span className="h-1 w-1 rounded-full bg-brand-500" />
              <span>Una selezione dall'archivio MAX</span>
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition hover:text-brand-700"
            >
              Apri le fotografie <span aria-hidden="true">→</span>
            </button>
          </div>
        </article>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-600">Dentro l'album</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">Ogni momento ha il suo ritmo.</h2>
          </div>
          <p className="text-sm text-ink-900/50">Seleziona una foto per ingrandirla</p>
        </div>

        <div className="mt-7 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {PHOTOS.map((photo, index) => (
            <Reveal key={photo.file} delay={(index % 3) * 60} className="mb-4 break-inside-avoid">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full overflow-hidden rounded-2xl bg-ink-950 text-left ring-1 ring-ink-950/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                aria-label={`Apri foto ${index + 1} di ${PHOTOS.length}: ${photo.alt}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="block h-auto w-full transition duration-700 group-hover:scale-[1.025]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink-950/45 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute bottom-3 left-3 rounded-full bg-ink-950/55 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {String(index + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {activePhoto && activeIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-950/95 p-4 backdrop-blur-sm sm:p-8"
          onClick={close}
          role="presentation"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Chiudi la foto"
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-2xl text-white transition hover:bg-white/20 sm:right-7 sm:top-7"
          >×</button>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); go(-1); }}
            aria-label="Foto precedente"
            className="absolute left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-7 sm:h-14 sm:w-14"
          ><ArrowIcon direction="left" /></button>
          <figure className="flex max-h-full max-w-full flex-col items-center" onClick={(event) => event.stopPropagation()}>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[calc(100svh-8rem)] max-w-[calc(100vw-5rem)] rounded-lg object-contain shadow-2xl sm:max-h-[calc(100svh-7rem)] sm:max-w-[calc(100vw-12rem)]"
            />
            <figcaption className="mt-4 flex items-center gap-3 text-xs text-white/65 sm:text-sm">
              <span>{activePhoto.alt}</span>
              <span className="text-white/30">·</span>
              <span className="tabular-nums">{String(activeIndex + 1).padStart(2, "0")} / {String(PHOTOS.length).padStart(2, "0")}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(event) => { event.stopPropagation(); go(1); }}
            aria-label="Foto successiva"
            className="absolute right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:h-14 sm:w-14"
          ><ArrowIcon direction="right" /></button>
        </div>
      )}
    </main>
  );
}
