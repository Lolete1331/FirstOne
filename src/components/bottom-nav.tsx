"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { NAV_ITEMS } from "./nav-items";
import { Icon, IconTile, type IconName } from "./icons";
import { useAuth } from "./auth-provider";
import { Avatar } from "./avatar";

/** En el móvil caben 4 apartados fijos (solo iconos); el resto va en «Más». */
const MAIN_ICONS: Partial<Record<string, IconName>> = { "/jugar": "inicio", "/juegos": "dado" };
const MAIN = NAV_ITEMS.slice(0, 4).map((i) => ({ ...i, icon: MAIN_ICONS[i.href] ?? i.icon, label: i.href === "/jugar" ? "Inicio" : i.label }));
const MORE: { href: string; label: string; hint: string; icon: IconName }[] = [
  ...NAV_ITEMS.slice(4).map((i) => ({
    ...i,
    hint: i.href === "/history" ? "Quién escribió cada palabra" : "Cómo va el año en cifras",
  })),
  { href: "/grupos", label: "Grupos", hint: "Compite con tu gente", icon: "grupos" },
  { href: "/lectura", label: "Lectura", hint: "Para niños con dislexia", icon: "lectura" },
  { href: "/que-es", label: "¿Qué es FirstOne?", hint: "Reglas y preguntas", icon: "info" },
];

function isActive(pathname: string, href: string) {
  return pathname.startsWith(href) || (href === "/juegos" && pathname.startsWith("/palabra-oculta"));
}

/** Navegación inferior tipo app (solo móvil): barra flotante en forma de pastilla, con «Más». */
export function BottomNav() {
  const pathname = usePathname();
  const { profile } = useAuth();
  const [open, setOpen] = useState(false);
  const moreActive = MORE.some((i) => isActive(pathname, i.href)) || pathname.startsWith("/u/");

  // Cerrar al cambiar de página o con la tecla Escape.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pill = (
    <motion.span
      layoutId="bottom-pill"
      className="fo-nav-pill absolute inset-0 rounded-full bg-lime/15 ring-1 ring-lime/40"
      transition={{ type: "spring", stiffness: 500, damping: 38 }}
    />
  );
  const itemClass = "relative w-full grid place-items-center rounded-full py-3";

  return (
    <>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="md:hidden fixed inset-0 z-40 bg-black/30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              id="fo-mas"
              role="dialog"
              aria-label="Más apartados"
              className="md:hidden fixed inset-x-3 z-50 rounded-3xl border border-line bg-surface p-3 shadow-[0_12px_40px_rgba(0,0,0,0.22)]"
              style={{ bottom: "calc(env(safe-area-inset-bottom) + 5.25rem)" }}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 480, damping: 36 }}
            >
              <Link
                href={profile ? `/u/${profile.username}` : "/login"}
                className="flex items-center gap-3 rounded-2xl p-2.5 hover:bg-surface-2"
              >
                {profile ? (
                  <Avatar username={profile.username} path={profile.avatar_hidden ? null : profile.avatar_path} className="size-11 text-base" />
                ) : (
                  <IconTile name="perfil" size="sm" solid />
                )}
                <span className="min-w-0">
                  <span className="block font-bold truncate">{profile ? `@${profile.username}` : "Entrar o crear cuenta"}</span>
                  <span className="block text-xs text-muted">{profile ? "Tu perfil, tu foto y tus insignias" : "Guarda tus palabras, rachas e insignias"}</span>
                </span>
                <Icon name="flecha" className="ml-auto size-4 text-muted" />
              </Link>
              <div className="my-2 h-px bg-line" />
              <ul className="grid grid-cols-2 gap-2">
                {MORE.map((i, n) => {
                  const active = isActive(pathname, i.href);
                  const wide = n === MORE.length - 1 && MORE.length % 2 === 1;
                  return (
                    <li key={i.href} className={wide ? "col-span-2" : ""}>
                      <Link
                        href={i.href}
                        aria-current={active ? "page" : undefined}
                        className={`flex h-full gap-2 rounded-2xl border p-3 ${wide ? "flex-row items-center gap-3" : "flex-col"} ${active ? "border-lime bg-lime/10" : "border-line hover:bg-surface-2"}`}
                      >
                        <IconTile name={i.icon} size="sm" solid={active} />
                        <span>
                          <span className="block font-bold text-sm leading-tight">{i.label}</span>
                          <span className="block text-[11px] text-muted leading-snug">{i.hint}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <nav
        aria-label="Secciones"
        className="md:hidden fixed inset-x-3 z-50 rounded-full border border-line bg-surface/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
        style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
      >
        <ul className="grid grid-cols-5 p-1">
          {MAIN.map((item) => {
            const active = !open && isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} aria-label={item.label} title={item.label} className={itemClass}>
                  {active && pill}
                  <Icon name={item.icon} className={`relative size-[26px] ${active ? "fo-nav-on" : "text-muted"}`} strokeWidth={active ? 2.2 : 1.9} />
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="fo-mas"
              aria-label={open ? "Cerrar" : "Más apartados"}
              className={itemClass}
            >
              {(open || moreActive) && pill}
              <Icon name="mas" className={`relative size-[26px] ${open || moreActive ? "fo-nav-on" : "text-muted"}`} strokeWidth={2.4} />
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
