"use client";
import { useRef, useState } from "react";
import { Avatar } from "@/components/avatar";
import { useAuth } from "@/components/auth-provider";
import { getSupabase } from "@/lib/supabase/client";
import { prepareAvatar } from "@/lib/avatar/resize";

/**
 * Foto del perfil. En tu perfil: cambiarla (desde la galería) o quitarla.
 * En el de otra persona: denunciarla si es ofensiva.
 */
export function AvatarBlock({ username, path, isMe, onChanged }: { username: string; path: string | null; isMe: boolean; onChanged: () => void }) {
  const { profile: me, refreshProfile } = useAuth();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const done = async () => {
    onChanged();
    await refreshProfile();
  };

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setMsg(null);
    try {
      const blob = await prepareAvatar(file);
      const res = await fetch("/api/avatar", { method: "POST", body: blob, headers: { "content-type": blob.type } });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No hemos podido subir la foto.");
      await done();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "No hemos podido subir la foto.");
    } finally {
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  };

  const remove = async () => {
    if (!window.confirm("¿Quitar tu foto de perfil?")) return;
    setBusy(true);
    const res = await fetch("/api/avatar", { method: "DELETE" });
    setBusy(false);
    if (res.ok) await done();
    else setMsg("No hemos podido quitar la foto.");
  };

  const report = async () => {
    if (!window.confirm(`¿Denunciar la foto de @${username} por ser ofensiva o inapropiada?`)) return;
    const { error } = await getSupabase().rpc("report_avatar", { p_username: username });
    setMsg(error ? error.message : "Gracias. La revisaremos.");
  };

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative">
        <Avatar username={username} path={path} className={`size-16 sm:size-20 text-2xl sm:text-4xl ${busy ? "opacity-50" : ""}`} />
        {isMe && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            disabled={busy}
            aria-label={path ? "Cambiar foto de perfil" : "Poner foto de perfil"}
            className="absolute -bottom-1 -right-1 grid place-items-center size-7 rounded-full bg-lime text-bg border-2 border-surface shadow"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M4 8 H7 L8.5 5.5 H15.5 L17 8 H20 V19 H4 Z" />
              <circle cx={12} cy={13} r={3.2} />
            </svg>
          </button>
        )}
      </div>
      {isMe && (
        <>
          <input ref={input} type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
          <div className="flex gap-2 text-xs">
            <button type="button" onClick={() => input.current?.click()} disabled={busy} className="underline">
              {busy ? "Subiendo…" : path ? "Cambiar foto" : "Poner foto"}
            </button>
            {path && !busy && (
              <button type="button" onClick={remove} className="text-muted underline">
                Quitar
              </button>
            )}
          </div>
        </>
      )}
      {!isMe && path && me && (
        <button type="button" onClick={report} className="text-[11px] text-muted underline">
          Denunciar foto
        </button>
      )}
      {msg && <p className="max-w-40 text-center text-xs text-muted">{msg}</p>}
    </div>
  );
}
