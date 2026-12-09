"use client";
import { useAuth } from "@/components/auth-provider";
import { Icon } from "@/components/icons";

/** Saludo de la portada: con tu nombre si has entrado. */
export function Greeting() {
  const { profile, loading } = useAuth();
  const name = !loading && profile ? profile.username : null;
  return (
    <div className="mt-8 text-center">
      {name && (
        <p className="inline-flex items-center gap-1.5 text-sm text-muted">
          <Icon name="corona" className="size-4 text-gold" /> Hola, <b className="text-text">@{name}</b>
        </p>
      )}
      <h1 className="mt-1 font-display font-black text-2xl sm:text-4xl leading-tight tracking-tight">
        ¿Qué te <span className="text-gradient">apetece</span> hoy?
      </h1>
    </div>
  );
}
