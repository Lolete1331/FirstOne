"use client";
import { useNow } from "@/lib/hooks/use-now";
import { msToNextDay } from "@/lib/oculta/game";
import { StreakNote } from "@/components/racha/streak";

/** «Nuevo juego a las 01:00 (tu hora) · en 05:12:33». */
export function NextDay({
  label = "Nuevo juego",
  className = "mt-4 text-sm text-[#6b6256]",
  done = false,
}: {
  label?: string;
  className?: string;
  /** Solo al terminar se enseña la racha y la cuenta atrás (mientras se juega, menos cosas en pantalla). */
  done?: boolean;
}) {
  const now = useNow();
  const ms = now ? msToNextDay() : null;
  const at = now
    ? new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1)).toLocaleTimeString("es", { hour: "2-digit", minute: "2-digit" })
    : null;
  if (ms === null || !done) return null;
  const s = Math.floor(ms / 1000);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <>
    <StreakNote />
    <p className={className}>
      {label} cada día a las {at} (tu hora) · próximo en{" "}
      <span className="font-mono tabular-nums">{pad(Math.floor(s / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}</span>
    </p>
    </>
  );
}
