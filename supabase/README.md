# Banco da área do cliente

O site só mostra a área do cliente quando `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY` existem. Sem elas, `/cliente` responde 404.

## No computador

```bash
npx supabase@3.8.0 start     # precisa do Docker aberto
npm run cliente:dados        # clientes fictícios, só em banco recém-criado
npm run cliente:teste        # tenta atravessar a separação entre clientes
```

Os scripts em `local/` criam e apagam dados e se recusam a rodar fora do computador. Os códigos de acesso chegam em http://127.0.0.1:54324.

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
