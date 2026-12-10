/**
 * Iconografía propia de FirstOne: trazo redondeado de 2 px sobre una rejilla de 24, con `currentColor`.
 * Sustituye a los emojis en menús, tarjetas y botones (los emojis cambian según el móvil y no son de la marca).
 */
import type { SVGProps } from "react";

export type IconName =
  | "corona"
  | "medalla"
  | "juegos"
  | "lectura"
  | "oculta"
  | "significa"
  | "sopa"
  | "existe"
  | "anagramas"
  | "refranes"
  | "intrusa"
  | "bov"
  | "ahorcado"
  | "envivo"
  | "ranking"
  | "historial"
  | "estadisticas"
  | "grupos"
  | "racha"
  | "calendario"
  | "flecha"
  | "compartir"
  | "trofeo"
  | "buscar"
  | "jugar"
  | "pluma"
  | "ajustes"
  | "regla"
  | "fuegos"
  | "estrella"
  | "rayo"
  | "diana"
  | "salvavidas"
  | "foto"
  | "menu"
  | "mas"
  | "perfil"
  | "info"
  | "inicio"
  | "dado";

const P: Record<IconName, React.ReactNode> = {
  corona: <path d="M3 18 L4.5 7 L9 11.5 L12 5 L15 11.5 L19.5 7 L21 18 Z M3 21 H21" />,
  medalla: (
    <>
      <path d="M8 2.5 L10.5 9 M16 2.5 L13.5 9" />
      <circle cx={12} cy={15} r={6} />
      <path d="M10.8 13.2 L12.4 12.2 V18" />
    </>
  ),
  jugar: (
    <>
      <path d="M4 20 L4 9 L7 11.5 L9.5 6 L12 11.5 L14.5 6 L17 11.5 L20 9 V20 Z" />
      <path d="M8 16 H16" />
    </>
  ),
  juegos: (
    <>
      <rect x={3} y={4} width={9} height={9} rx={2.2} transform="rotate(-6 7.5 8.5)" />
      <rect x={12} y={11} width={9} height={9} rx={2.2} transform="rotate(6 16.5 15.5)" />
      <path d="M6.5 8.5 H8.5 M15.5 15.5 h2" />
    </>
  ),
  lectura: (
    <>
      <path d="M12 6.5 C10 5 6.5 4.5 3 5.2 V18.5 C6.5 17.8 10 18.3 12 19.8 C14 18.3 17.5 17.8 21 18.5 V5.2 C17.5 4.5 14 5 12 6.5 Z" />
      <path d="M12 6.5 V19.8" />
    </>
  ),
  oculta: (
    <>
      <rect x={2.5} y={4} width={6} height={6} rx={1.5} />
      <rect x={10} y={4} width={6} height={6} rx={1.5} />
      <circle cx={14.5} cy={15} r={4} />
      <path d="M17.5 18 L21 21.5" />
    </>
  ),
  significa: (
    <>
      <path d="M12 6.5 C10 5 6.5 4.5 3 5.2 V18.5 C6.5 17.8 10 18.3 12 19.8 C14 18.3 17.5 17.8 21 18.5 V5.2 C17.5 4.5 14 5 12 6.5 Z" />
      <path d="M15 10 a1.8 1.8 0 1 1 2.4 1.7 c-.6 .3 -.8 .7 -.8 1.3 M16.6 15.3 v.1" />
    </>
  ),
  sopa: (
    <>
      <rect x={3} y={3} width={18} height={18} rx={3} />
      <path d="M7.5 8 h.1 M12 8 h.1 M16.5 8 h.1 M7.5 12 h.1 M16.5 12 h.1 M7.5 16 h.1 M12 16 h.1 M16.5 16 h.1" strokeWidth={2.6} />
      <path d="M6.5 12 H13" strokeWidth={3.2} opacity={0.35} />
    </>
  ),
  existe: (
    <>
      <circle cx={8} cy={12} r={5.5} />
      <path d="M5.6 12 L7.4 13.8 L10.5 10.4" />
      <circle cx={16.5} cy={12} r={5.5} />
      <path d="M14.5 10 L18.5 14 M18.5 10 L14.5 14" />
    </>
  ),
  anagramas: (
    <>
      <path d="M3 7 H8 C11 7 13 17 16 17 H21 M18 14 L21 17 L18 20" />
      <path d="M3 17 H8 C9.3 17 10.4 15.6 11.3 13.8 M12.7 10.2 C13.6 8.4 14.7 7 16 7 H21 M18 4 L21 7 L18 10" />
    </>
  ),
  refranes: (
    <>
      <path d="M4 5 H20 V16 H11 L6.5 20 V16 H4 Z" />
      <path d="M8.5 9 L7.5 11 M11.5 9 L10.5 11 M13 11 L14 9 M16 11 L17 9" />
    </>
  ),
  intrusa: (
    <>
      <rect x={3} y={3} width={7.5} height={7.5} rx={2} />
      <rect x={13.5} y={3} width={7.5} height={7.5} rx={2} />
      <rect x={3} y={13.5} width={7.5} height={7.5} rx={2} />
      <circle cx={17.25} cy={17.25} r={3.9} />
    </>
  ),
  bov: (
    <>
      <path d="M4 5 V19 H8.5 A3.5 3.5 0 0 0 8.5 12 H4 M4 5 H8 A3 3 0 0 1 8 11" />
      <path d="M13 5 L16.5 19 L20 5" />
    </>
  ),
  ahorcado: (
    <>
      <path d="M3 21 H12 M6 21 V3 H15 V6" />
      <circle cx={15} cy={8.5} r={2.5} />
      <path d="M15 11 V16 M12.5 13 H17.5 M15 16 L13 19 M15 16 L17 19" />
    </>
  ),
  envivo: (
    <>
      <circle cx={12} cy={12} r={2.3} />
      <path d="M7.8 7.8 a6 6 0 0 0 0 8.4 M16.2 7.8 a6 6 0 0 1 0 8.4 M4.9 4.9 a10 10 0 0 0 0 14.2 M19.1 4.9 a10 10 0 0 1 0 14.2" />
    </>
  ),
  ranking: (
    <>
      <path d="M9 21 V10 H15 V21 M3 21 V14 H9 M15 21 V16.5 H21 V21 M2 21 H22" />
      <path d="M9.8 6.5 L10.6 3.5 L12 5 L13.4 3.5 L14.2 6.5 Z" />
    </>
  ),
  historial: (
    <>
      <path d="M6.5 3 H17.5 M6.5 21 H17.5" />
      <path d="M8 3 C8 9 12 10 12 12 C12 14 8 15 8 21 M16 3 C16 9 12 10 12 12 C12 14 16 15 16 21" />
    </>
  ),
  estadisticas: (
    <>
      <path d="M3 21 H21" />
      <rect x={4.5} y={13} width={3.5} height={8} rx={1} />
      <rect x={10.25} y={6} width={3.5} height={15} rx={1} />
      <rect x={16} y={10} width={3.5} height={11} rx={1} />
    </>
  ),
  grupos: (
    <>
      <circle cx={12} cy={8} r={3.2} />
      <path d="M5.5 20 C5.5 15.5 8.5 13.5 12 13.5 C15.5 13.5 18.5 15.5 18.5 20" />
      <circle cx={5} cy={10} r={2.2} />
      <circle cx={19} cy={10} r={2.2} />
      <path d="M1.8 18 C2 15.6 3.2 14.4 4.8 14.2 M22.2 18 C22 15.6 20.8 14.4 19.2 14.2" />
    </>
  ),
  racha: <path d="M12 21.5 C7.5 21.5 5 18.5 5 14.8 C5 10.5 9 8.6 9.5 3 C13 5 14 8 13.6 10.6 C15 9.8 15.8 8.6 16 7.3 C18 9.3 19 11.9 19 14.8 C19 18.5 16.5 21.5 12 21.5 Z M12 21.5 C10.4 21.5 9.5 20.3 9.5 18.8 C9.5 16.8 11.5 16 12 13.8 C13.6 15 14.5 16.9 14.5 18.8 C14.5 20.3 13.6 21.5 12 21.5 Z" />,
  calendario: (
    <>
      <rect x={3} y={4.5} width={18} height={16.5} rx={3} />
      <path d="M3 9.5 H21 M8 2.5 V6.5 M16 2.5 V6.5 M7.5 13.5 h.1 M12 13.5 h.1 M16.5 13.5 h.1 M7.5 17 h.1 M12 17 h.1" />
    </>
  ),
  flecha: <path d="M4 12 H20 M14 6 L20 12 L14 18" />,
  compartir: (
    <>
      <path d="M12 3 V15 M7.5 7.5 L12 3 L16.5 7.5" />
      <path d="M5 12 V19 A2 2 0 0 0 7 21 H17 A2 2 0 0 0 19 19 V12" />
    </>
  ),
  trofeo: (
    <>
      <path d="M7 4 H17 V9 A5 5 0 0 1 7 9 Z M7 6 H3.5 C3.5 9 5 10.5 7.4 10.8 M17 6 H20.5 C20.5 9 19 10.5 16.6 10.8" />
      <path d="M12 14 V18 M8 21 H16 M9 18 H15 V21 H9 Z" />
    </>
  ),
  buscar: (
    <>
      <circle cx={10.5} cy={10.5} r={6.5} />
      <path d="M15.5 15.5 L21 21" />
    </>
  ),
  regla: (
    <>
      <rect x={2} y={8} width={20} height={8} rx={1.8} />
      <path d="M6 8 V11 M10 8 V12.5 M14 8 V11 M18 8 V12.5" />
    </>
  ),
  fuegos: (
    <>
      <path d="M12 12 V3 M12 12 L5.6 5.6 M12 12 L18.4 5.6 M12 12 H3 M12 12 H21 M12 12 L5.6 18.4 M12 12 L18.4 18.4" strokeDasharray="2.5 2.5" />
      <circle cx={12} cy={12} r={1.6} />
    </>
  ),
  estrella: <path d="M12 2.8 L14.8 8.6 L21.2 9.4 L16.5 13.8 L17.7 20.2 L12 17.1 L6.3 20.2 L7.5 13.8 L2.8 9.4 L9.2 8.6 Z" />,
  rayo: <path d="M13.5 2.5 L4.5 13.5 H11.5 L10.5 21.5 L19.5 10.5 H12.5 Z" />,
  diana: (
    <>
      <circle cx={12} cy={12} r={9} />
      <circle cx={12} cy={12} r={5} />
      <circle cx={12} cy={12} r={1.3} />
    </>
  ),
  salvavidas: (
    <>
      <circle cx={12} cy={12} r={9} />
      <circle cx={12} cy={12} r={4} />
      <path d="M5.6 5.6 L9.2 9.2 M18.4 5.6 L14.8 9.2 M5.6 18.4 L9.2 14.8 M18.4 18.4 L14.8 14.8" />
    </>
  ),
  ajustes: (
    <>
      <path d="M4 7 H13 M17 7 H20 M4 17 H7 M11 17 H20" />
      <circle cx={15} cy={7} r={2.3} />
      <circle cx={9} cy={17} r={2.3} />
    </>
  ),
  foto: (
    <>
      <path d="M4 8 H7 L8.5 5.5 H15.5 L17 8 H20 V19 H4 Z" />
      <circle cx={12} cy={13} r={3.2} />
    </>
  ),
  menu: (
    <>
      <rect x={3} y={15} width={18} height={6} rx={3} />
      <path d="M7 18 H7.01 M12 18 H12.01 M17 18 H17.01 M6 4 H18 M6 9 H14" />
    </>
  ),
  mas: (
    <>
      <circle cx={5} cy={12} r={1.6} />
      <circle cx={12} cy={12} r={1.6} />
      <circle cx={19} cy={12} r={1.6} />
    </>
  ),
  perfil: (
    <>
      <circle cx={12} cy={8.5} r={4} />
      <path d="M4.5 20.5 C5.5 16 8.5 14 12 14 C15.5 14 18.5 16 19.5 20.5" />
    </>
  ),
  info: (
    <>
      <circle cx={12} cy={12} r={9} />
      <path d="M12 11 V16.5 M12 7.6 V7.7" />
    </>
  ),
  inicio: (
    <>
      <path d="M3.5 11 L12 4 L20.5 11" />
      <path d="M5.5 9.5 V20 H18.5 V9.5" />
      <path d="M10 20 V14.5 H14 V20" />
    </>
  ),
  dado: (
    <>
      <path d="M12 3 L20 7.5 L12 12 L4 7.5 Z" />
      <path d="M4 7.5 V16.5 L12 21 L20 16.5 V7.5 M12 12 V21" />
      <circle cx={12} cy={7.5} r={0.95} />
      <circle cx={6.4} cy={11.6} r={0.95} />
      <circle cx={9.6} cy={17} r={0.95} />
      <circle cx={14} cy={13.1} r={0.95} />
      <circle cx={16} cy={14.3} r={0.95} />
      <circle cx={18} cy={15.4} r={0.95} />
    </>
  ),
  pluma: (
    <>
      <path d="M20 4 C13 4 7 9 5.5 17 L4 20.5 M20 4 C20 11 15 16 8 17.5" />
      <path d="M9 13 L14 13" />
    </>
  ),
};

export function Icon({ name, className = "size-5", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...rest}
    >
      {P[name]}
    </svg>
  );
}

/** Icono dentro de una baldosa redondeada (verde claro de la marca). `solid` = baldosa verde intenso. */
export function IconTile({ name, size = "md", solid = false, className = "" }: { name: IconName; size?: "sm" | "md" | "lg"; solid?: boolean; className?: string }) {
  const box = size === "lg" ? "size-14 rounded-2xl" : size === "sm" ? "size-9 rounded-xl" : "size-12 rounded-2xl";
  const ic = size === "lg" ? "size-7" : size === "sm" ? "size-[18px]" : "size-6";
  return (
    <span className={`fo-tile ${solid ? "fo-tile-solid" : ""} inline-grid place-items-center shrink-0 ${box} ${className}`}>
      <Icon name={name} className={ic} />
    </span>
  );
}
