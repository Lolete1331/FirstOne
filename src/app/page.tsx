import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import { PressBand } from "@/components/press-band";
import { CARD_TONES, Illustration } from "@/components/illustrations";
import { ThemeToggle } from "@/components/theme-toggle";
import { LegalLinks } from "@/components/legal/legal-links";
import { LEGAL } from "@/lib/legal";
import { GroupInviteBanner } from "@/components/grupos/invite-banner";
import { WordChallengersBanner } from "@/components/racha/challengers-banner";

export const metadata: Metadata = {
  title: { absolute: "FirstOne — juega con las palabras del español" },
  alternates: { canonical: "/" },
};

/** Portada: elegir entre el juego y la sección de lectura (dislexia). */
export default function Portada() {
  return (
    <>
      <div className="fo-backdrop" aria-hidden />
      <GroupInviteBanner />
      <WordChallengersBanner />
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 py-10 sm:py-16 flex flex-col">
        <div className="flex justify-end -mt-4 mb-2">
          <ThemeToggle />
        </div>
        <div className="flex items-center justify-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon.svg" alt="" width={44} height={44} className="size-11" />
          <span className="font-display font-black text-3xl tracking-tight">
            First<span className="text-gradient">One</span>
          </span>
        </div>
        <h1 className="mt-8 text-center font-[family-name:'Cormorant_Garamond'] font-bold text-3xl sm:text-5xl leading-tight">
          ¿Qué te apetece hoy?
        </h1>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          <Link
            href="/jugar"
            className={`group col-span-2 relative overflow-hidden rounded-[1.75rem] px-6 py-6 sm:px-8 sm:py-8 flex items-center gap-4 shadow-[0_10px_30px_rgba(43,38,34,0.25)] hover:-translate-y-1 transition-transform ${CARD_TONES.burdeos}`}
          >
            <span className="flex-1 min-w-0">
              <span className="block text-[11px] uppercase tracking-[0.25em] opacity-80">El juego</span>
              <span className="mt-1 block font-[family-name:'Cormorant_Garamond'] font-bold text-3xl sm:text-5xl leading-[0.95]">
                Adueñarte de palabras
              </span>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#f7f0e1] text-[#8c2f39] font-bold px-5 py-2 text-sm group-hover:gap-3 transition-all">
                Jugar →
              </span>
            </span>
            <Illustration name="medalla" className="size-28 sm:size-40 shrink-0 -mr-2 drop-shadow-lg group-hover:rotate-[-6deg] transition-transform" />
          </Link>

          <Link
            href="/juegos"
            className={`group relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7 flex flex-col shadow-[0_10px_30px_rgba(43,38,34,0.2)] hover:-translate-y-1 transition-transform ${CARD_TONES.papel}`}
          >
            <Illustration name="juegos" className="size-20 sm:size-28 group-hover:scale-105 transition-transform" />
            <span className="mt-3 block font-[family-name:'Cormorant_Garamond'] font-bold text-2xl sm:text-4xl leading-[0.95]">Juegos de palabras</span>
            <span className="mt-1 text-xs sm:text-sm opacity-80">9 juegos nuevos cada día</span>
          </Link>

          <Link
            href="/lectura"
            className={`group relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7 flex flex-col shadow-[0_10px_30px_rgba(43,38,34,0.2)] hover:-translate-y-1 transition-transform ${CARD_TONES.papel}`}
          >
            <Illustration name="lectura" className="size-20 sm:size-28 group-hover:scale-105 transition-transform" />
            <span className="mt-3 block font-[family-name:'Cormorant_Garamond'] font-bold text-2xl sm:text-4xl leading-[0.95]">Leer y escribir mejor</span>
            <span className="mt-1 text-xs sm:text-sm opacity-80">Para niños con dislexia</span>
          </Link>
        </div>

        <div className="mt-8">
          <PressBand compact />
        </div>

        <footer className="mt-auto pt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
          <Link href="/que-es" className="hover:text-lime">¿Qué es FirstOne?</Link>
          <a href="https://www.tiktok.com/@firstone.es" target="_blank" rel="noopener noreferrer" className="hover:text-lime">
            TikTok @firstone.es
          </a>
          <LegalLinks className="w-full text-xs" email={LEGAL.contactEmail} />
        </footer>
      </main>
    </>
  );
}
