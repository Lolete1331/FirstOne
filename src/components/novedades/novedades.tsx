"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/auth-provider";
import { Icon, IconTile, type IconName } from "@/components/icons";

/** Aviso de novedades: se enseña una vez por dispositivo hasta esta fecha (fin del 16-dic-2026, hora de España). */
const UNTIL = Date.parse("2026-12-16T23:00:00Z");
const KEY = "fo-novedades-2026-12";

const ITEMS: { icon: IconName; title: string; text: string }[] = [
  { icon: "estrella", title: "Nuevo aspecto", text: "Más limpio, con el verde de FirstOne y dibujos propios. ¿Prefieres el de antes? Cámbialo en el botón de Pantalla, arriba." },
  { icon: "menu", title: "Menú más cómodo", text: "En el móvil, el menú flota abajo: todo a un toque." },
];

export function NovedadesDialog() {
  const { profile } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (Date.now() > UNTIL) return;
    let seen = false;
    try {
      seen = localStorage.getItem(KEY) === "1";
    } catch {}
    if (seen) return;
    // Un momento de espera para que primero se vea la página.
    const t = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(t);
  }, []);

  // No interrumpir mientras alguien crea su cuenta o entra.
  if (!open || pathname.startsWith("/login") || pathname.startsWith("/onboarding")) return null;

  function close() {
    setOpen(false);
    try {
      localStorage.setItem(KEY, "1");
    } catch {}
  }

  const photoHref = profile ? `/u/${profile.username}` : "/login";

  return (
    <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/40 p-3 sm:p-6" onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="novedades-titulo"
        className="card relative w-full max-w-md p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={close} aria-label="Cerrar" className="absolute top-2 right-3 text-muted hover:text-text text-2xl leading-none">
          ×
        </button>
        <p className="text-xs font-bold uppercase tracking-wider text-muted">Novedades</p>
        <h2 id="novedades-titulo" className="mt-1 font-display font-black text-2xl leading-tight pr-6">
          FirstOne <span className="text-gradient">se renueva</span>
        </h2>

        <ul className="mt-4 grid gap-3">
          {ITEMS.map((it) => (
            <li key={it.title} className="flex gap-3">
              <IconTile name={it.icon} size="sm" />
              <div>
                <p className="font-bold leading-snug">{it.title}</p>
                <p className="text-sm text-muted leading-snug">{it.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="fo-feature mt-4 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <IconTile name="foto" size="sm" solid />
            <p className="font-bold text-lg leading-snug">Ya puedes poner tu foto de perfil</p>
          </div>
          <ol className="mt-3 grid gap-1.5 text-sm">
            {!profile && <li><b>1.</b> Entra o crea tu cuenta gratis.</li>}
            <li><b>{profile ? 1 : 2}.</b> Pulsa tu nombre o tu inicial, arriba a la derecha.</li>
            <li className="flex items-center gap-1 flex-wrap">
              <b>{profile ? 2 : 3}.</b> Pulsa la cámara
              <span className="inline-grid place-items-center size-6 rounded-full bg-lime text-black border-2 border-white">
                <Icon name="foto" className="size-3.5" strokeWidth={2.4} />
              </span>
              y elige una foto de tu galería.
            </li>
          </ol>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link href={photoHref} onClick={close} className="rounded-full bg-lime text-black font-bold px-5 py-2.5">
            {profile ? "Poner mi foto" : "Entrar y poner foto"}
          </Link>
          <button onClick={close} className="rounded-full border border-line px-5 py-2.5 font-bold text-sm">
            Ahora no
          </button>
        </div>
      </div>
    </div>
  );
}
