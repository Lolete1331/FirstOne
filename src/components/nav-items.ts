import type { NavIconName } from "./illustrations";

export const NAV_ITEMS: { href: string; label: string; icon: NavIconName }[] = [
  { href: "/jugar", label: "Jugar", icon: "jugar" },
  { href: "/juegos", label: "Juegos", icon: "juegos" },
  { href: "/live", label: "En vivo", icon: "envivo" },
  { href: "/rankings", label: "Ranking", icon: "ranking" },
  { href: "/history", label: "Historial", icon: "historial" },
  { href: "/stats", label: "Estadísticas", icon: "estadisticas" },
];
