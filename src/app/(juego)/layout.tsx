import { Suspense } from "react";
import { Header, HeaderShell } from "@/components/header";
import { BottomNav } from "@/components/bottom-nav";
import { LegalLinks } from "@/components/legal/legal-links";
import { LEGAL } from "@/lib/legal";
import { GroupInviteBanner } from "@/components/grupos/invite-banner";
import { WordChallengersBanner } from "@/components/racha/challengers-banner";
import { NovedadesDialog } from "@/components/novedades/novedades";

/** Diseño del juego: cabecera, fondo neón y menú inferior. */
export default function JuegoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="fo-backdrop" aria-hidden />
      <Suspense fallback={<HeaderShell />}>
        <Header />
      </Suspense>
      <GroupInviteBanner />
      <WordChallengersBanner />
      <Suspense>
        <NovedadesDialog />
      </Suspense>
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pb-8">{children}</main>
      <footer className="w-full max-w-5xl mx-auto px-4 pb-28 md:pb-8 text-xs text-muted">
        <LegalLinks email={LEGAL.contactEmail} />
      </footer>
      <Suspense>
        <BottomNav />
      </Suspense>
    </>
  );
}
