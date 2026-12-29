import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { areaAtiva, opcoesCookie } from "@/lib/cliente/config";

const semLogin = ["/cliente/entrar", "/cliente/privacidade"];

/** Renova a sessão e manda para a entrada quem não está logado. A proteção dos dados fica no banco, não aqui. */
export async function proxy(request: NextRequest) {
  let resposta = NextResponse.next({ request });
  if (!areaAtiva) return resposta;

  const supabase = createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookieOptions: opcoesCookie,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (novos, cabecalhos) => {
        novos.forEach(({ name, value }) => request.cookies.set(name, value));
        resposta = NextResponse.next({ request });
        novos.forEach(({ name, value, options }) => resposta.cookies.set(name, value, options));
        Object.entries(cabecalhos).forEach(([nome, valor]) => resposta.headers.set(nome, valor));
      },
    },
  });
  const { data } = await supabase.auth.getClaims();

  if (!data?.claims && !semLogin.includes(request.nextUrl.pathname)) {
    const entrada = NextResponse.redirect(new URL("/cliente/entrar", request.url));
    resposta.cookies.getAll().forEach((c) => entrada.cookies.set(c));
    return entrada;
  }
  return resposta;
}

export const config = { matcher: ["/cliente", "/cliente/:path*"] };
