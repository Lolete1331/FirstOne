"use client";
/* eslint-disable @next/next/no-img-element */
import { avatarUrl } from "@/lib/avatar/url";

/** Foto de perfil, o la inicial del @usuario si no tiene (o está oculta por denuncias). */
export function Avatar({ username, path, className = "size-9 text-sm" }: { username: string; path?: string | null; className?: string }) {
  const url = avatarUrl(path);
  if (url)
    return <img src={url} alt="" width={256} height={256} loading="lazy" className={`shrink-0 rounded-full object-cover bg-surface-2 ${className}`} />;
  return (
    <span className={`shrink-0 grid place-items-center rounded-full fo-tile-solid font-bold uppercase ${className}`} aria-hidden>
      {username[0]}
    </span>
  );
}
