import type { Metadata } from "next";
import Link from "next/link";
import { StreakBanner } from "./streak-banner";
import { CARD_TONES, Illustration, type CardTone, type IllustrationName } from "@/components/illustrations";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";

export const metadata: Metadata = {
  title: "Juegos de palabras del día",
  description:
    "Juegos diarios con las palabras del español: la palabra oculta, ¿qué significa?, sopa de letras, ¿existe o no existe?, anagramas, refranes, la intrusa, ortografía y el ahorcado. Gratis.",
  alternates: { canonical: "/juegos" },
};

const OTHER = "papel";
const GAMES = [
  {
    href: "/palabra-oculta",
    icon: "🔎",
    ill: "oculta" as IllustrationName,
    tone: "burdeos" as CardTone,
    title: "La palabra oculta",
    text: "Una palabra escondida y seis intentos para encontrarla. ¿Serás de los primeros del día?",
  },
  {
    href: "/juegos/que-significa",
    icon: "📖",
    ill: "significa" as IllustrationName,
    tone: OTHER as CardTone,
    title: "¿Qué significa?",
    text: "Cinco palabras curiosas del español y tres definiciones. ¿Sabes cuál es la buena?",
  },
  {
    href: "/juegos/sopa-de-letras",
    icon: "🔤",
    ill: "sopa" as IllustrationName,
    tone: OTHER as CardTone,
    title: "Sopa de letras",
    text: "Una sopa nueva cada día con un tema distinto. Encuentra todas las palabras y descubre qué significan.",
  },
  {
    href: "/juegos/existe",
    icon: "🤔",
    ill: "existe" as IllustrationName,
    tone: OTHER as CardTone,
    title: "¿Existe o no existe?",
    text: "Diez palabras: unas están en el diccionario y otras nos las hemos inventado. ¿Sabes distinguirlas?",
  },
  {
    href: "/juegos/anagramas",
    icon: "🔀",
    ill: "anagramas" as IllustrationName,
    tone: OTHER as CardTone,
    title: "Anagramas",
    text: "Siete letras. ¿Cuántas palabras eres capaz de formar con ellas?",
  },
  {
    href: "/juegos/refranes",
    icon: "🗣️",
    ill: "refranes" as IllustrationName,
    tone: OTHER as CardTone,
    title: "Refranes",
    text: "Cinco refranes a medias. ¿Sabes cómo terminan?",
  },
  {
    href: "/juegos/intrusa",
    icon: "🧩",
    ill: "intrusa" as IllustrationName,
    tone: OTHER as CardTone,
    title: "La intrusa",
    text: "Cuatro palabras y una que no encaja con las demás.",
  },
  {
    href: "/juegos/b-o-v",
    icon: "✍️",
    ill: "bov" as IllustrationName,
    tone: OTHER as CardTone,
    title: "¿B o V?",
    text: "Ortografía rápida: b o v, g o j, con h o sin h.",
  },
  {
    href: "/juegos/ahorcado",
    icon: "🎯",
    ill: "ahorcado" as IllustrationName,
    tone: OTHER as CardTone,
    title: "El ahorcado",
    text: "Tres palabras para adivinar letra a letra, con su tema como pista.",
  },
];

export default function JuegosPage() {
  return (
    <div className="pt-8 max-w-3xl mx-auto">
      <h1 className="text-center font-[family-name:'Cormorant_Garamond'] font-bold text-4xl sm:text-6xl">Juegos de palabras</h1>
      <p className="mt-1 text-center font-[family-name:'EB_Garamond'] italic text-lg text-muted">Nuevos cada día.</p>
      <StreakBanner />
      <ul className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        {GAMES.map((g, i) => (
          <li key={g.href} className={i === 0 ? "col-span-2 sm:col-span-1" : ""}>
            <Link
              href={g.href}
              title={g.text}
              className={`group h-full flex ${i === 0 ? "flex-row sm:flex-col items-center sm:items-start" : "flex-col"} gap-2 rounded-[1.5rem] p-4 sm:p-5 shadow-[0_8px_24px_rgba(43,38,34,0.2)] hover:-translate-y-1 transition-transform ${CARD_TONES[g.tone]}`}
            >
              <Illustration name={g.ill} className={`${i === 0 ? "size-24 sm:size-20" : "size-20"} shrink-0 group-hover:scale-105 group-hover:-rotate-3 transition-transform`} />
              <span className="min-w-0">
                <span className={`block font-[family-name:'Cormorant_Garamond'] font-bold leading-[0.95] ${i === 0 ? "text-3xl" : "text-xl sm:text-2xl"}`}>{g.title}</span>
                {i === 0 && <span className="mt-1 block text-sm opacity-85 sm:hidden">{g.text}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-muted">
        ¿Prefieres competir? En <Link href="/jugar" className="underline hover:text-lime">Jugar</Link> cada palabra solo puede tener un dueño al año.
      </p>
    </div>
  );
}
