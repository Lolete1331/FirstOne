import { afterAll, describe, expect, it } from "vitest";
import { asRole, createUser, hasDb, pool } from "./helpers";

describe.skipIf(!hasDb)("fotos de perfil", () => {
  afterAll(async () => {
    if (hasDb) await pool.end();
  });

  it("solo el servidor pone la foto, con ruta propia y como mucho 10 cambios al día", async () => {
    const u = await createUser();
    const other = await createUser();
    // Desde la app no se puede tocar la foto (ni la propia ni la de otro)
    await expect(asRole("authenticated", u.id, "update public.profiles set avatar_path = $2 where id = $1", [u.id, `${u.id}/abcdefgh.webp`])).rejects.toThrow();
    await expect(asRole("authenticated", u.id, "select public.set_avatar($1, $2)", [u.id, `${u.id}/abcdefgh.webp`])).rejects.toThrow();
    // El servidor (postgres en los tests) sí, pero solo con una ruta dentro de la carpeta de esa persona
    const bad = await pool.query("select public.set_avatar($1, $2) as r", [u.id, `${other.id}/abcdefgh.webp`]);
    expect(bad.rows[0].r.status).toBe("invalid");
    const ok = await pool.query("select public.set_avatar($1, $2) as r", [u.id, `${u.id}/abcdefgh.webp`]);
    expect(ok.rows[0].r).toEqual({ status: "ok", old: null });
    const again = await pool.query("select public.set_avatar($1, $2) as r", [u.id, `${u.id}/ijklmnop.webp`]);
    expect(again.rows[0].r).toEqual({ status: "ok", old: `${u.id}/abcdefgh.webp` });
    for (let i = 0; i < 8; i++) await pool.query("select public.set_avatar($1, $2)", [u.id, `${u.id}/foto${i}xxxx.webp`]);
    const limit = await pool.query("select public.set_avatar($1, $2) as r", [u.id, `${u.id}/otraxxxxx.webp`]);
    expect(limit.rows[0].r.status).toBe("rate_limited");
    // Quitarla siempre se puede
    const removed = await pool.query("select public.set_avatar($1, null) as r", [u.id]);
    expect(removed.rows[0].r).toEqual({ status: "ok", old: `${u.id}/foto7xxxx.webp` });
  });

  it("3 denuncias de personas distintas ocultan la foto hasta que un admin decide", async () => {
    const target = await createUser();
    const [r1, r2, r3] = [await createUser(), await createUser(), await createUser()];
    const admin = await createUser();
    await pool.query("select public.make_admin($1)", [admin.username]);
    await pool.query("select public.set_avatar($1, $2)", [target.id, `${target.id}/fotofoto.webp`]);
    const hidden = async () => (await pool.query("select avatar_hidden as h from public.profiles where id = $1", [target.id])).rows[0].h;

    expect((await asRole<{ r: string }>("authenticated", target.id, "select public.report_avatar($1) as r", [target.username]))[0].r).toBe("own");
    await asRole("authenticated", r1.id, "select public.report_avatar($1)", [target.username]);
    await asRole("authenticated", r1.id, "select public.report_avatar($1)", [target.username]); // repetir no suma
    await asRole("authenticated", r2.id, "select public.report_avatar($1)", [target.username]);
    expect(await hidden()).toBe(false);
    await asRole("authenticated", r3.id, "select public.report_avatar($1)", [target.username]);
    expect(await hidden()).toBe(true);

    // Solo el admin ve la lista y decide
    await expect(asRole("authenticated", r1.id, "select * from public.admin_avatar_reports()")).rejects.toThrow();
    const list = await asRole<{ username: string; reports: string }>("authenticated", admin.id, "select * from public.admin_avatar_reports()");
    expect(list.find((x) => x.username === target.username)?.reports).toBe("3");
    await asRole("authenticated", admin.id, "select public.admin_moderate_avatar($1, true)", [target.username]);
    expect(await hidden()).toBe(false);
    const [{ old }] = await asRole<{ old: string }>("authenticated", admin.id, "select public.admin_moderate_avatar($1, false) as old", [target.username]);
    expect(old).toBe(`${target.id}/fotofoto.webp`);
    const { rows } = await pool.query("select avatar_path from public.profiles where id = $1", [target.id]);
    expect(rows[0].avatar_path).toBeNull();
    // Sin foto no hay nada que denunciar
    expect((await asRole<{ r: string }>("authenticated", r1.id, "select public.report_avatar($1) as r", [target.username]))[0].r).toBe("no_photo");
  });
});
