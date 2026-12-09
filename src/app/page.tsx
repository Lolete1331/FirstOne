import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import { PressBand } from "@/components/press-band";
import { Icon, IconTile } from "@/components/icons";
import { Greeting } from "@/components/greeting";
import { ThemeToggle } from "@/components/theme-toggle";
import { LegalLinks } from "@/components/legal/legal-links";
import { LEGAL } from "@/lib/legal";
import { GroupInviteBanner } from "@/components/grupos/invite-banner";
import { WordChallengersBanner } from "@/components/racha/challengers-banner";
import { NovedadesDialog } from "@/components/novedades/novedades";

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
      <Suspense>
        <NovedadesDialog />
      </Suspense>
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
        <Greeting />

        <div className="mt-6 grid gap-3">
          <Link
            href="/jugar"
            className="group card fo-feature px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 hover:border-lime/60 transition-colors"
          >
            <IconTile name="medalla" size="lg" solid />
            <span className="flex-1 min-w-0">
              <span className="block font-display font-black text-xl sm:text-2xl leading-tight">Adueñarte de palabras</span>
              <span className="block text-sm text-muted">Sé el primero del mundo en escribir cada palabra.</span>
            </span>
            <Icon name="flecha" className="size-6 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/juegos"
            className="group rounded-3xl px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 border-2 border-[#d9c9a3] bg-[#f7f0e1] text-[#2b2622]"
          >
            <IconTile name="juegos" size="lg" />
            <span className="flex-1 min-w-0">
              <span className="block font-[family-name:'Cormorant_Garamond'] font-bold text-2xl sm:text-3xl leading-tight">Juegos de palabras</span>
              <span className="block text-sm text-[#6b6256]">La palabra oculta, sopa de letras, refranes… Nuevos cada día.</span>
            </span>
            <Icon name="flecha" className="size-6 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>

          <Link
            href="/lectura"
            className="group rounded-3xl px-5 py-4 sm:px-6 sm:py-5 flex items-center gap-4 border-2 border-[#d9c9a3] bg-[#fbf5e6] text-[#2b2b2b]"
          >
            <IconTile name="lectura" size="lg" />
            <span className="flex-1 min-w-0">
              <span className="block font-sans font-bold text-xl sm:text-2xl leading-tight">Leer y escribir mejor</span>
              <span className="block text-sm text-[#4a4a4a]">Actividades para niños y niñas con dislexia.</span>
            </span>
            <Icon name="flecha" className="size-6 shrink-0 group-hover:translate-x-1 transition-transform" />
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
