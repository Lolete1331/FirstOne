import type { Metadata } from "next";
import Link from "next/link";
import { StreakBanner } from "./streak-banner";
import { IconTile, type IconName } from "@/components/icons";
import "@fontsource/cormorant-garamond/latin-700.css";
import "@fontsource/eb-garamond/latin-400.css";
import "@fontsource/eb-garamond/latin-400-italic.css";

export const metadata: Metadata = {
  title: "Juegos de palabras del día",
  description:
    "Juegos diarios con las palabras del español: la palabra oculta, ¿qué significa?, sopa de letras, ¿existe o no existe?, anagramas, refranes, la intrusa, ortografía y el ahorcado. Gratis.",
  alternates: { canonical: "/juegos" },
};

const GAMES = [
  {
    href: "/palabra-oculta",
    icon: "oculta" as IconName,
    title: "La palabra oculta",
    text: "Una palabra escondida y seis intentos para encontrarla. ¿Serás de los primeros del día?",
  },
  {
    href: "/juegos/que-significa",
    icon: "significa" as IconName,
    title: "¿Qué significa?",
    text: "Cinco palabras curiosas del español y tres definiciones. ¿Sabes cuál es la buena?",
  },
  {
    href: "/juegos/sopa-de-letras",
    icon: "sopa" as IconName,
    title: "Sopa de letras",
    text: "Una sopa nueva cada día con un tema distinto. Encuentra todas las palabras y descubre qué significan.",
  },
  {
    href: "/juegos/existe",
    icon: "existe" as IconName,
    title: "¿Existe o no existe?",
    text: "Diez palabras: unas están en el diccionario y otras nos las hemos inventado. ¿Sabes distinguirlas?",
  },
  {
    href: "/juegos/anagramas",
    icon: "anagramas" as IconName,
    title: "Anagramas",
    text: "Siete letras. ¿Cuántas palabras eres capaz de formar con ellas?",
  },
  {
    href: "/juegos/refranes",
    icon: "refranes" as IconName,
    title: "Refranes",
    text: "Cinco refranes a medias. ¿Sabes cómo terminan?",
  },
  {
    href: "/juegos/intrusa",
    icon: "intrusa" as IconName,
    title: "La intrusa",
    text: "Cuatro palabras y una que no encaja con las demás.",
  },
  {
    href: "/juegos/b-o-v",
    icon: "bov" as IconName,
    title: "¿B o V?",
    text: "Ortografía rápida: b o v, g o j, con h o sin h.",
  },
  {
    href: "/juegos/ahorcado",
    icon: "ahorcado" as IconName,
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
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {GAMES.map((g, i) => (
          <li key={g.href}>
            <Link
              href={g.href}
              className={`group h-full ${i === 0 ? "fo-feature" : ""} flex flex-col sm:flex-row items-center sm:items-center text-center sm:text-left gap-1 sm:gap-4 rounded-2xl sm:rounded-3xl border-2 border-[#d9c9a3] bg-[#f7f0e1] text-[#2b2622] px-3 py-4 sm:p-5 hover:-translate-y-1 transition-transform`}
            >
              <IconTile name={g.icon} size="lg" solid={i === 0} />
              <div className="flex-1 min-w-0">
                <h2 className="font-[family-name:'Cormorant_Garamond'] font-bold text-xl sm:text-3xl leading-tight">{g.title}</h2>
                <p className="hidden sm:block mt-1 text-[#4a4a4a] leading-relaxed">{g.text}</p>
              </div>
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
