-- Reforço da entrada: limite de tentativas, sem senha, sessão com prazo e dados dentro do razoável.

-- 1. Limite de pedidos e tentativas. As chaves chegam embaralhadas pelo site: aqui não há e-mail nem IP.
create table privado.tentativas (
  chave text not null check (char_length(chave) <= 100),
  criado_em timestamptz not null default now()
);
create index on privado.tentativas (chave, criado_em);
create index on privado.tentativas (criado_em);
alter table privado.tentativas enable row level security;

-- Registra uma tentativa se nenhuma chave passou do seu limite na janela. Só o servidor do site pode chamar.
create function public.registrar_tentativa(chaves text[], limites integer[], janela interval) returns boolean
language plpgsql volatile security definer set search_path = ''
as $$
declare
  c text;
begin
  if cardinality(chaves) = 0 or cardinality(chaves) <> cardinality(limites) or janela > interval '1 day' then
    raise exception 'Parâmetros inválidos.';
  end if;
  -- Pedidos simultâneos da mesma pessoa esperam a vez. A ordem fixa evita travamento.
  for c in select x from unnest(chaves) x order by x loop
    perform pg_advisory_xact_lock(hashtextextended(c, 0));
  end loop;
  delete from privado.tentativas where criado_em < now() - interval '1 day';
  if exists (
    select 1 from unnest(chaves, limites) as l (chave, limite)
    where (select count(*) from privado.tentativas t where t.chave = l.chave and t.criado_em > now() - janela) >= l.limite
  ) then
    return false;
  end if;
  insert into privado.tentativas (chave) select unnest(chaves);
  return true;
end;
$$;
revoke all on function public.registrar_tentativa(text[], integer[], interval) from public, anon, authenticated;
grant execute on function public.registrar_tentativa(text[], integer[], interval) to service_role;

-- 2. A entrada é só por código: ninguém define senha, nem falando direto com a API.
create function privado.recusar_senha() returns trigger
language plpgsql set search_path = ''
as $$
begin
  raise exception 'A entrada é feita somente por código.';
end;
$$;
revoke all on function privado.recusar_senha() from public;
create trigger recusar_senha before update of encrypted_password on auth.users
  for each row when (new.encrypted_password is distinct from old.encrypted_password)
  execute function privado.recusar_senha();

-- 3. A sessão vale enquanto existir (sair apaga) e por no máximo 7 dias.
create function privado.sessao_valida() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from auth.sessions
    where id = (auth.jwt() ->> 'session_id')::uuid
      and user_id = auth.uid()
      and created_at > now() - interval '7 days'
  );
$$;
revoke all on function privado.sessao_valida() from public;
grant execute on function privado.sessao_valida() to authenticated;

create function public.sessao_valida() returns boolean
language sql stable security invoker set search_path = ''
as $$ select privado.sessao_valida(); $$;
revoke all on function public.sessao_valida() from public, anon;
grant execute on function public.sessao_valida() to authenticated;

create or replace function privado.eh_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select privado.sessao_valida()
    and exists (select 1 from privado.administradores where usuario_id = (select auth.uid()));
$$;

-- Restritiva: soma-se às regras que já existem, para leitura e gravação.
create policy "so com sessao valida" on public.clientes as restrictive for all to authenticated
  using ((select privado.sessao_valida())) with check ((select privado.sessao_valida()));
create policy "so com sessao valida" on public.projetos as restrictive for all to authenticated
  using ((select privado.sessao_valida())) with check ((select privado.sessao_valida()));
create policy "so com sessao valida" on public.etapas as restrictive for all to authenticated
  using ((select privado.sessao_valida())) with check ((select privado.sessao_valida()));
create policy "so com sessao valida" on public.documentos as restrictive for all to authenticated
  using ((select privado.sessao_valida())) with check ((select privado.sessao_valida()));
create policy "documentos so com sessao valida" on storage.objects as restrictive for all to authenticated
  using (bucket_id <> 'documentos' or (select privado.sessao_valida()))
  with check (bucket_id <> 'documentos' or (select privado.sessao_valida()));

-- 4. Datas e textos dentro do razoável, também para quem não passa pela tela.
alter table public.projetos
  add check (inicio between '2000-01-01' and '2100-12-31'),
  add check (previsao between '2000-01-01' and '2100-12-31'),
  add check (cardinality(escopo) <= 100 and char_length(array_to_string(escopo, '')) <= 30000);
