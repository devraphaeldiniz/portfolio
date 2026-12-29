-- Área do cliente: cada cliente só enxerga os próprios projetos, etapas e documentos.
-- A regra fica no banco (RLS). Só o administrador grava.

create schema privado;
revoke all on schema privado from public;
grant usage on schema privado to authenticated;

create table privado.administradores (
  usuario_id uuid primary key references auth.users (id) on delete cascade
);
alter table privado.administradores enable row level security;

create function privado.eh_admin() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from privado.administradores where usuario_id = (select auth.uid()));
$$;
revoke all on function privado.eh_admin() from public;
grant execute on function privado.eh_admin() to authenticated;

-- Usada pelo site para saber se mostra o painel. Responde só sobre quem está perguntando.
create function public.sou_admin() returns boolean
language sql stable security invoker set search_path = ''
as $$ select privado.eh_admin(); $$;
revoke all on function public.sou_admin() from public, anon;
grant execute on function public.sou_admin() to authenticated;

create type public.situacao_projeto as enum ('combinado', 'em_andamento', 'pausado', 'entregue');
create type public.tipo_documento as enum ('contrato', 'recibo', 'orcamento', 'relatorio', 'outro');

create table public.clientes (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null unique references auth.users (id) on delete restrict,
  nome text not null check (char_length(nome) between 2 and 120),
  email text not null unique check (email = lower(email)),
  criado_em timestamptz not null default now()
);

create table public.projetos (
  id uuid primary key default gen_random_uuid(),
  cliente_id uuid not null references public.clientes (id) on delete restrict,
  nome text not null check (char_length(nome) between 2 and 120),
  resumo text not null default '' check (char_length(resumo) <= 1000),
  escopo text[] not null default '{}',
  valor_centavos integer not null check (valor_centavos >= 0),
  situacao public.situacao_projeto not null default 'combinado',
  inicio date,
  previsao date,
  criado_em timestamptz not null default now()
);
create index on public.projetos (cliente_id);

create table public.etapas (
  id uuid primary key default gen_random_uuid(),
  projeto_id uuid not null references public.projetos (id) on delete cascade,
  titulo text not null check (char_length(titulo) between 2 and 160),
  detalhe text not null default '' check (char_length(detalhe) <= 1000),
  concluida_em date,
  criado_em timestamptz not null default now()
);
create index on public.etapas (projeto_id);

create table public.documentos (
  id uuid primary key default gen_random_uuid(),
  projeto_id uuid not null references public.projetos (id) on delete restrict,
  tipo public.tipo_documento not null,
  titulo text not null check (char_length(titulo) between 2 and 160),
  caminho text not null unique,
  tamanho integer not null check (tamanho > 0),
  criado_em timestamptz not null default now()
);
create index on public.documentos (projeto_id);

alter table public.clientes enable row level security;
alter table public.projetos enable row level security;
alter table public.etapas enable row level security;
alter table public.documentos enable row level security;

revoke all on public.clientes, public.projetos, public.etapas, public.documentos from anon, authenticated;
grant select, insert, update, delete on public.clientes, public.projetos, public.etapas, public.documentos to authenticated;
grant select, insert, update, delete on public.clientes, public.projetos, public.etapas, public.documentos to service_role;
grant usage on schema privado to service_role;
grant select, insert, delete on privado.administradores to service_role;

create policy "admin faz tudo" on public.clientes for all to authenticated
  using ((select privado.eh_admin())) with check ((select privado.eh_admin()));
create policy "admin faz tudo" on public.projetos for all to authenticated
  using ((select privado.eh_admin())) with check ((select privado.eh_admin()));
create policy "admin faz tudo" on public.etapas for all to authenticated
  using ((select privado.eh_admin())) with check ((select privado.eh_admin()));
create policy "admin faz tudo" on public.documentos for all to authenticated
  using ((select privado.eh_admin())) with check ((select privado.eh_admin()));

create policy "cliente le o proprio cadastro" on public.clientes for select to authenticated
  using (usuario_id = (select auth.uid()));
-- As consultas abaixo passam pelas políticas da tabela anterior, então a posse é verificada em cadeia.
create policy "cliente le os proprios projetos" on public.projetos for select to authenticated
  using (exists (select 1 from public.clientes c where c.id = cliente_id and c.usuario_id = (select auth.uid())));
create policy "cliente le as proprias etapas" on public.etapas for select to authenticated
  using (exists (select 1 from public.projetos p where p.id = projeto_id));
create policy "cliente le os proprios documentos" on public.documentos for select to authenticated
  using (exists (select 1 from public.projetos p where p.id = projeto_id));

-- Arquivos: espaço privado, só PDF, até 4 MB.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documentos', 'documentos', false, 4194304, array['application/pdf']);

create policy "admin gerencia arquivos" on storage.objects for all to authenticated
  using (bucket_id = 'documentos' and (select privado.eh_admin()))
  with check (bucket_id = 'documentos' and (select privado.eh_admin()));
create policy "cliente baixa os proprios arquivos" on storage.objects for select to authenticated
  using (bucket_id = 'documentos' and exists (select 1 from public.documentos d where d.caminho = storage.objects.name));
