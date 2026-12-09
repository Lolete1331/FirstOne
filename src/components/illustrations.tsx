/**
 * Dibujos propios de FirstOne (estilo grabado: trazo de tinta clara + toques dorados).
 * Usan `currentColor` para el trazo y `--ill-accent` para el color de realce, así sirven sobre cualquier tarjeta.
 */
import type { SVGProps } from "react";

export type IllustrationName =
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
  | "ahorcado";

const A = "var(--ill-accent, #e6c36a)";

function Tile({ x, y, s = 26, letter, fill = "none", text = "currentColor" }: { x: number; y: number; s?: number; letter?: string; fill?: string; text?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={s} height={s} rx={5} fill={fill} stroke="currentColor" strokeWidth={3} />
      {letter && (
        <text x={x + s / 2} y={y + s / 2 + 1} textAnchor="middle" dominantBaseline="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={s * 0.62} fill={text}>
          {letter}
        </text>
      )}
    </g>
  );
}

const DRAW: Record<IllustrationName, React.ReactNode> = {
  medalla: (
    <>
      <path d="M42 14 L56 50 M78 14 L64 50" stroke="currentColor" strokeWidth={9} strokeLinecap="round" />
      <circle cx={60} cy={74} r={32} fill={A} stroke="currentColor" strokeWidth={4} />
      <circle cx={60} cy={74} r={23} fill="none" stroke="currentColor" strokeWidth={2.5} strokeDasharray="3 4" />
      <path d="M55 64 L64 60 V90 M55 90 H72" stroke="currentColor" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </>
  ),
  juegos: (
    <>
      <g transform="rotate(-12 40 62)">
        <Tile x={18} y={40} s={40} letter="J" />
      </g>
      <g transform="rotate(8 80 50)">
        <Tile x={60} y={26} s={40} letter="U" fill={A} text="#2b2622" />
      </g>
      <g transform="rotate(-4 76 92)">
        <Tile x={56} y={70} s={36} letter="E" />
      </g>
      <path d="M22 26 l4 -8 l4 8 l-4 8 z M100 96 l3 -6 l3 6 l-3 6 z" fill={A} />
    </>
  ),
  lectura: (
    <>
      <path d="M60 36 C46 26 28 26 16 30 V94 C28 90 46 90 60 100 C74 90 92 90 104 94 V30 C92 26 74 26 60 36 Z" fill="none" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 36 V100" stroke="currentColor" strokeWidth={3} />
      <path d="M26 46 H50 M26 58 H50 M26 70 H44 M70 46 H94 M70 58 H94 M70 70 H88" stroke="currentColor" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <path d="M86 12 l5 10 l11 2 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -2 z" fill={A} stroke="currentColor" strokeWidth={2} strokeLinejoin="round" />
    </>
  ),
  oculta: (
    <>
      <Tile x={10} y={30} s={30} letter="S" fill={A} text="#2b2622" />
      <Tile x={45} y={30} s={30} letter="?" />
      <Tile x={80} y={30} s={30} letter="?" />
      <circle cx={70} cy={80} r={18} fill="none" stroke="currentColor" strokeWidth={5} />
      <path d="M83 93 L102 110" stroke="currentColor" strokeWidth={8} strokeLinecap="round" />
    </>
  ),
  significa: (
    <>
      <path d="M60 30 C46 22 28 22 16 26 V92 C28 88 46 88 60 96 C74 88 92 88 104 92 V26 C92 22 74 22 60 30 Z" fill="none" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />
      <path d="M60 30 V96" stroke="currentColor" strokeWidth={3} />
      <circle cx={84} cy={50} r={15} fill={A} stroke="currentColor" strokeWidth={3} />
      <text x={84} y={51} textAnchor="middle" dominantBaseline="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={20} fill="#2b2622">?</text>
      <path d="M26 44 H50 M26 56 H50 M26 68 H44" stroke="currentColor" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
    </>
  ),
  sopa: (
    <>
      {["CASA", "SOLE", "PATO", "LUNA"].map((row, r) =>
        [...row].map((ch, c) => (
          <text key={`${r}${c}`} x={24 + c * 24} y={28 + r * 24} textAnchor="middle" dominantBaseline="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={17} fill="currentColor">
            {ch}
          </text>
        )),
      )}
      <rect x={10} y={16} width={98} height={24} rx={12} fill="none" stroke={A} strokeWidth={4} />
      <rect x={12} y={16} width={24} height={96} rx={12} fill="none" stroke={A} strokeWidth={4} />
    </>
  ),
  existe: (
    <>
      <circle cx={38} cy={60} r={26} fill={A} stroke="currentColor" strokeWidth={4} />
      <path d="M26 60 L35 70 L51 50" stroke="#2b2622" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={84} cy={60} r={26} fill="none" stroke="currentColor" strokeWidth={4} />
      <path d="M74 50 L94 70 M94 50 L74 70" stroke="currentColor" strokeWidth={6} strokeLinecap="round" />
    </>
  ),
  anagramas: (
    <>
      <g transform="rotate(-10 30 40)"><Tile x={14} y={22} s={30} letter="R" /></g>
      <g transform="rotate(12 66 34)"><Tile x={50} y={16} s={30} letter="O" fill={A} text="#2b2622" /></g>
      <g transform="rotate(-6 96 44)"><Tile x={82} y={28} s={30} letter="M" /></g>
      <path d="M28 82 C44 104 76 104 92 82" stroke="currentColor" strokeWidth={4} fill="none" strokeLinecap="round" />
      <path d="M84 76 L93 82 L86 92" stroke="currentColor" strokeWidth={4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  refranes: (
    <>
      <path d="M16 24 H104 V78 H52 L32 98 V78 H16 Z" fill="none" stroke="currentColor" strokeWidth={4} strokeLinejoin="round" />
      <text x={36} y={58} fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill={A}>«</text>
      <text x={64} y={58} fontFamily="Georgia, serif" fontWeight={700} fontSize={22} fill="currentColor">…</text>
      <text x={78} y={58} fontFamily="Georgia, serif" fontWeight={700} fontSize={44} fill={A}>»</text>
    </>
  ),
  intrusa: (
    <>
      <Tile x={18} y={18} s={36} />
      <Tile x={66} y={18} s={36} />
      <Tile x={18} y={66} s={36} />
      <g transform="rotate(14 84 84)"><Tile x={66} y={66} s={36} letter="!" fill={A} text="#2b2622" /></g>
      <path d="M28 36 H44 M76 36 H92 M28 84 H44" stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
    </>
  ),
  bov: (
    <>
      <g transform="rotate(-8 36 56)"><Tile x={12} y={30} s={48} letter="B" fill={A} text="#2b2622" /></g>
      <g transform="rotate(8 84 64)"><Tile x={60} y={40} s={48} letter="V" /></g>
      <text x={60} y={110} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={16} fill="currentColor">¿o?</text>
    </>
  ),
  ahorcado: (
    <>
      <path d="M20 104 H64 M34 104 V18 H80 V32" stroke="currentColor" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={80} cy={44} r={11} fill={A} stroke="currentColor" strokeWidth={3} />
      <path d="M80 55 V78 M80 62 L68 72 M80 62 L92 72" stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
      <path d="M70 100 H80 M86 100 H96 M102 100 H112" stroke="currentColor" strokeWidth={4} strokeLinecap="round" />
    </>
  ),
};

export function Illustration({ name, className, ...rest }: { name: IllustrationName } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={className} {...rest}>
      {DRAW[name]}
    </svg>
  );
}

/** Colores de tarjeta (clásicos con fuerza). */
export const CARD_TONES = {
  burdeos: "bg-[#8c2f39] text-[#f7f0e1] [--ill-accent:#e6c36a]",
  azul: "bg-[#2f4a63] text-[#f7f0e1] [--ill-accent:#e6c36a]",
  oliva: "bg-[#4f6a3a] text-[#f7f0e1] [--ill-accent:#f0d27a]",
  tinta: "bg-[#2b2622] text-[#f7f0e1] [--ill-accent:#d9b04f]",
  dorado: "bg-[#b08a2e] text-[#2b2622] [--ill-accent:#f7f0e1]",
  teja: "bg-[#a4532c] text-[#f7f0e1] [--ill-accent:#f0d27a]",
} as const;
export type CardTone = keyof typeof CARD_TONES;
