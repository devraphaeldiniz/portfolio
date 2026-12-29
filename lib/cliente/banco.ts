import "server-only";
import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { comPrazo, opcoesCookie } from "./config";

const url = () => process.env.SUPABASE_URL!;
const chavePublica = () => process.env.SUPABASE_PUBLISHABLE_KEY!;
const semSessao = { auth: { persistSession: false, autoRefreshToken: false } };

/** Banco com a identidade de quem está logado: as regras de acesso (RLS) valem para tudo o que passar por aqui. */
export async function banco() {
  const pote = await cookies();
  return createServerClient(url(), chavePublica(), {
    cookieOptions: opcoesCookie,
    cookies: {
      getAll: () => pote.getAll(),
      setAll: (novos) => {
        try {
          novos.forEach(({ name, value, options }) => pote.set(name, value, comPrazo(options)));
        } catch {
          // Componentes de servidor não gravam cookies. Quem renova a sessão é o proxy.ts.
        }
      },
    },
  });
}

/** Sem identidade nenhuma. Serve só para pedir o código de acesso. */
export const bancoAnonimo = () => createClient(url(), chavePublica(), semSessao);

/** Ignora as regras de acesso. Usar apenas para criar o login de um cliente, depois de exigirAdmin(), e para contar tentativas de entrada. */
export function bancoMestre() {
  const chave = process.env.SUPABASE_SECRET_KEY;
  if (!chave) throw new Error("SUPABASE_SECRET_KEY não configurada.");
  return createClient(url(), chave, semSessao);
}
