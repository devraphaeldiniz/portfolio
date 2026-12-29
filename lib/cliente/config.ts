/** A área do cliente só existe quando o Supabase está configurado. Sem isso, as rotas respondem 404. */
export const areaAtiva = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

/** O site só lê a sessão no servidor, então o cookie fica fora do alcance do JavaScript da página. */
export const opcoesCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/cliente",
};
