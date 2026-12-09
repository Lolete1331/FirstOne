"use client";
import { useEffect, useState } from "react";

/**
 * Hora actual que se actualiza justo al empezar cada segundo (no cada 1000 ms desde que se montó: en el
 * móvil eso se desfasa y el contador se salta segundos). null en el servidor (evita desajustes de hidratación).
 */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      const d = new Date();
      setNow(d);
      t = setTimeout(tick, 1000 - d.getMilliseconds() + 15);
    };
    t = setTimeout(tick, 0);
    // Al volver a la pestaña, ponerse al día enseguida.
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        clearTimeout(t);
        tick();
      }
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearTimeout(t);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);
  return now;
}
