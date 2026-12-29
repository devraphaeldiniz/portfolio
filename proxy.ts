import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { areaAtiva, comPrazo, opcoesCookie } from "@/lib/cliente/config";

const semLogin = ["/cliente/entrar", "/cliente/privacidade"];

/** Só rodam os scripts que o próprio servidor marcou nesta resposta. */
function regraDeConteudo() {
  const nonce = btoa(crypto.randomUUID());
  return [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");
}

export async function proxy(request: NextRequest) {
  const regra = regraDeConteudo();
  request.headers.set("Content-Security-Policy", regra);
  const resposta = await conferirSessao(request);
  resposta.headers.set("Content-Security-Policy", regra);
  return resposta;
}

/** Renova a sessão e manda para a entrada quem não está logado. A proteção dos dados fica no banco, não aqui. */
async function conferirSessao(request: NextRequest) {
  let resposta = NextResponse.next({ request });
  if (!areaAtiva) return resposta;

  const supabase = createServerClient(process.env.SUPABASE_URL!, process.env.SUPABASE_PUBLISHABLE_KEY!, {
    cookieOptions: opcoesCookie,
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (novos, cabecalhos) => {
        novos.forEach(({ name, value }) => request.cookies.set(name, value));
        resposta = NextResponse.next({ request });
        novos.forEach(({ name, value, options }) => resposta.cookies.set(name, value, comPrazo(options)));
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
