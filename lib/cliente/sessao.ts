import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { banco } from "./banco";

export const usuarioAtual = cache(async () => {
  const supabase = await banco();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: valida, error } = await supabase.rpc("sessao_valida");
  if (error) throw new Error(`Falha ao conferir a sessão (${error.code}).`);
  return valida === true ? data.user : null;
});

export const ehAdmin = cache(async () => {
  const { data } = await (await banco()).rpc("sou_admin");
  return data === true;
});

export async function exigirUsuario() {
  const usuario = await usuarioAtual();
  if (!usuario) redirect("/cliente/entrar");
  return usuario;
}

export async function exigirAdmin() {
  await exigirUsuario();
  if (!(await ehAdmin())) redirect("/cliente");
}
