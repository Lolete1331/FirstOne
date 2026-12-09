"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { NAV_ITEMS } from "./nav-items";
import { NavIcon } from "./illustrations";

/** Navegación inferior tipo app (solo móvil): barra flotante en forma de pastilla. */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Secciones"
      className="md:hidden fixed inset-x-3 z-40 rounded-full border border-line bg-surface/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
      style={{ bottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
    >
      <ul className="grid grid-cols-6 p-1">
        {NAV_ITEMS.map((item) => {
          const active = pathname.startsWith(item.href) || (item.href === "/juegos" && pathname.startsWith("/palabra-oculta"));
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="relative flex flex-col items-center gap-0.5 rounded-full py-1.5 text-[9.5px] min-[380px]:text-[10px] font-medium whitespace-nowrap tracking-tight"
              >
                {active && (
                  <motion.span
                    layoutId="bottom-pill"
                    className="absolute inset-0 rounded-full bg-lime/15 ring-1 ring-lime/40"
                    transition={{ type: "spring", stiffness: 500, damping: 38 }}
                  />
                )}
                <NavIcon name={item.icon} className={`relative size-[22px] ${active ? "text-lime" : "text-muted"}`} />
                <span className={`relative ${active ? "text-text font-bold" : "text-muted"}`}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
