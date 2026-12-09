"use client";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { useRpc } from "@/lib/hooks/use-rpc";
import { Icon } from "@/components/icons";

type Streak = { current: number; best: number; today: boolean };

/** En «Juegos»: tu racha (con cuenta) o una invitación a crear cuenta para guardarla. */
export function StreakBanner() {
  const { profile, loading } = useAuth();
  const streak = useRpc<Streak>("user_streak", profile ? { p_username: profile.username } : null);
  if (loading) return <div className="mt-4 h-10" />;
  if (!profile)
    return (
      <p className="mt-4 rounded-2xl border border-line bg-surface/60 px-4 py-2 text-center text-sm text-muted">
        <Icon name="racha" className="inline size-4 -mt-0.5 text-[#f26b1d]" /> <Link href="/login?next=/juegos" className="underline text-text">Crea tu cuenta gratis</Link> para guardar tu racha.
      </p>
    );
  const s = streak.data;
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-2 text-sm">
      <span className="inline-flex items-center gap-1.5 font-display font-black text-lg"><Icon name="racha" className="size-5 text-[#f26b1d]" /> {s?.current ?? 0} {s?.current === 1 ? "día seguido" : "días seguidos"}</span>
      <span className="text-muted">{s?.today ? "Hoy ya has jugado ✓" : s && s.current > 0 ? "¡Juega hoy para no perder la racha!" : "Juega hoy para empezar una racha"}</span>
      <Link href={`/u/${profile.username}`} className="underline">Mis insignias</Link>
      <Link href="/grupos" className="underline">Mis grupos</Link>
    </div>
  );
}
