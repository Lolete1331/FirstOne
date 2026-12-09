import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import { PressBand } from "@/components/press-band";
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
        <h1 className="mt-8 text-center font-display font-black text-2xl sm:text-4xl leading-tight tracking-tight">
          ¿Qué te apetece hoy?
        </h1>

        <div className="mt-6 grid gap-3">
          <Link
            href="/jugar"
            className="group card px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 hover:border-lime/60 transition-colors"
          >
            <span className="text-4xl" aria-hidden>🥇</span>
            <span className="flex-1 min-w-0">
              <span className="block font-display font-black text-xl sm:text-2xl leading-tight">Adueñarte de palabras</span>
              <span className="block text-sm text-muted">Sé el primero del mundo en escribir cada palabra.</span>
            </span>
            <span className="text-2xl text-lime group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
          </Link>

          <Link
            href="/juegos"
            className="group rounded-3xl px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 border-2 border-[#d9c9a3] bg-[#f7f0e1] text-[#2b2622]"
          >
            <span className="text-4xl" aria-hidden>🎲</span>
            <span className="flex-1 min-w-0">
              <span className="block font-[family-name:'Cormorant_Garamond'] font-bold text-2xl sm:text-3xl leading-tight">Juegos de palabras</span>
              <span className="block text-sm text-[#6b6256]">La palabra oculta, sopa de letras, refranes… Nuevos cada día.</span>
            </span>
            <span className="text-2xl group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
          </Link>

          <Link
            href="/lectura"
            className="group rounded-3xl px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 border-2 border-[#d9c9a3] bg-[#fbf5e6] text-[#2b2b2b]"
          >
            <span className="text-4xl" aria-hidden>📚</span>
            <span className="flex-1 min-w-0">
              <span className="block font-sans font-bold text-xl sm:text-2xl leading-tight">Leer y escribir mejor</span>
              <span className="block text-sm text-[#4a4a4a]">Actividades para niños y niñas con dislexia.</span>
            </span>
            <span className="text-2xl text-[#2f6f6a] group-hover:translate-x-1 transition-transform" aria-hidden>→</span>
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
