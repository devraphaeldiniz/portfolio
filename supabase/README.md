# Banco da área do cliente

O site só mostra a área do cliente quando `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` existem. Sem elas, `/cliente` responde 404.

## No computador

```bash
npx supabase@3.8.0 start     # precisa do Docker aberto
npm run cliente:dados        # clientes fictícios, só em banco recém-criado
npm run cliente:teste        # tenta atravessar a separação entre clientes
```

Os scripts em `local/` criam e apagam dados e se recusam a rodar fora do computador. Os códigos de acesso chegam em http://127.0.0.1:54324.

## Regras da entrada

- Pedidos de código: 5 por hora para cada e-mail e 10 por hora para cada origem. Tentativas: 5 em 10 minutos por e-mail e origem, 20 por origem. Ficam em `lib/cliente/limite.ts` e precisam de `SUPABASE_SECRET_KEY`.
- A sessão vence com 1 dia sem uso (cookie) e em 7 dias no total (banco). Sair corta o acesso na hora.
- Senha é recusada pelo banco: a entrada é só por código.

As migrações precisam estar no banco antes de publicar o site. Sem elas, ninguém consegue entrar.

## Publicação

1. `npx supabase@3.8.0 link --project-ref <ref>`
2. `npx supabase@3.8.0 db push --remote --dry-run`, conferir e repetir sem `--dry-run`. Nunca usar `--include-seed`.
3. `npx supabase@3.8.0 config diff`, conferir e depois `config push`: cadastro aberto desligado, código de 8 números que vale 10 minutos e o e-mail em português.
4. Configurar o SMTP no painel do Supabase. A senha do SMTP não entra no repositório.
5. Criar o usuário administrador no painel e liberar pelo editor de SQL:

```sql
insert into privado.administradores
select id from auth.users where email = '<e-mail do administrador>';
```

6. Na Vercel, criar `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` e `SUPABASE_SECRET_KEY` somente em Production. A última ignora as regras de acesso: marcar como sensível e nunca usar com `NEXT_PUBLIC_`.
7. Repetir a tentativa de acesso cruzado com duas contas fictícias no banco online antes de cadastrar um cliente real.
