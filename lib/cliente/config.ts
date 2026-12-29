/** A área do cliente só existe quando o Supabase está configurado. Sem isso, as rotas respondem 404. */
export const areaAtiva = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

/** O site só lê a sessão no servidor, então o cookie fica fora do alcance do JavaScript da página. */
export const opcoesCookie = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/cliente",
};

/** Um dia sem uso encerra a sessão neste navegador. O limite total, de 7 dias, fica no banco. */
export const comPrazo = <T extends { maxAge?: number }>(opcoes: T): T =>
  opcoes.maxAge ? { ...opcoes, maxAge: 24 * 60 * 60 } : opcoes;
