import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { banco } from "./banco";

export const usuarioAtual = cache(async () => {
  const { data } = await (await banco()).auth.getUser();
  return data.user;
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
